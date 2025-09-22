"use client";
import { useEffect, useState } from "react";
import pLimit from "p-limit";
import { fetchMenuByResId } from "@/lib/fectchmenuByResId";

/* ───────── Types ───────── */
interface Cuisine {
  cuisine: string;
  city: string;
  restaurant_id: number;
}

interface DishDetail {
  price: number;
  veg_or_non_veg: string;
}

interface Menu {
  restaurant_id: number;
  menu: Record<string, Record<string, DishDetail>>;
}

interface CityEntry {
  cuisines: Set<string>;
  categories: Map<string, Map<string, DishDetail>>;
}

type CityMap = Map<string, CityEntry>;

const BATCH_SIZE = 10;

/* ───────── Component ───────── */
export default function Test({ data }: { data: Cuisine[] }) {
  const [cityMap, setCityMap] = useState<CityMap>(new Map());
  const [fetchedMenuIds, setFetchedMenuIds] = useState<Set<number>>(new Set());
  const [cityBatches, setCityBatches] = useState<string[][]>([]);
  const [currentBatchIndex, setCurrentBatchIndex] = useState(0);

  // 1️⃣ Prepare city batches on first load
  useEffect(() => {
    if (!data?.length) return;

    const uniqueCities = Array.from(
      new Set(data.map((d) => d.city.trim()).filter((c) => !!c))
    );
    const batches = [];
    for (let i = 0; i < uniqueCities.length; i += BATCH_SIZE) {
      batches.push(uniqueCities.slice(i, i + BATCH_SIZE));
    }
    setCityBatches(batches);
  }, [data]);

  // 2️⃣ When currentBatchIndex changes, fetch corresponding menus
  useEffect(() => {
    if (!data?.length || !cityBatches.length) return;

    const batchCities = cityBatches[currentBatchIndex] || [];
    const batchData = data.filter((d) => batchCities.includes(d.city.trim()));

    // update city cuisines
    setCityMap((prev) => {
      const next = new Map(prev);
      batchData.forEach(({ city: rawCity, cuisine: rawCuisine }) => {
        const city = rawCity.trim();
        if (!city) return;
        if (!next.has(city)) {
          next.set(city, { cuisines: new Set(), categories: new Map() });
        }
        const entry = next.get(city)!;
        rawCuisine.split(",").forEach((c) => {
          const cu = c.trim();
          if (cu) entry.cuisines.add(cu);
        });
      });
      return next;
    });

    // get IDs to fetch
    const idsToFetch = Array.from(
      new Set(
        batchData
          .map((d) => d.restaurant_id)
          .filter((id) => !fetchedMenuIds.has(id))
      )
    );

    if (idsToFetch.length === 0) return;

    let didCancel = false;
    const limit = pLimit(10);

    (async () => {
      const results = await Promise.all(
        idsToFetch.map((id) =>
          limit(async () => {
            try {
              const menu: Menu | null = await fetchMenuByResId(id);
              return menu ? { id, menuObj: menu.menu ?? {} } : null;
            } catch (err) {
              console.error("Failed to fetch menu for", id, err);
              return null;
            }
          })
        )
      );

      if (didCancel) return;

      setCityMap((prev) => {
        const next = new Map(prev);

        results.forEach((res) => {
          if (!res) return;
          const { id, menuObj } = res;

          batchData
            .filter((d) => d.restaurant_id === id)
            .forEach(({ city: rawCity }) => {
              const city = rawCity.trim();
              if (!city) return;

              if (!next.has(city)) {
                next.set(city, { cuisines: new Set(), categories: new Map() });
              }
              const entry = next.get(city)!;

              Object.entries(menuObj).forEach(
                ([category, dishes]: [string, Record<string, DishDetail>]) => {
                  if (!entry.categories.has(category)) {
                    entry.categories.set(category, new Map());
                  }
                  const dishMap = entry.categories.get(category)!;

                  Object.entries(dishes).forEach(
                    ([dishName, detail]: [string, DishDetail]) => {
                      dishMap.set(dishName, detail);
                    }
                  );
                }
              );
            });
        });

        return next;
      });

      setFetchedMenuIds((prev) => {
        const next = new Set(prev);
        idsToFetch.forEach((id) => next.add(id));
        return next;
      });
    })();

    return () => {
      didCancel = true;
    };
  }, [currentBatchIndex, cityBatches, data, fetchedMenuIds]);

  // 3️⃣ Render current city map
  const renderedCities = cityBatches
    .slice(0, currentBatchIndex + 1)
    .flat()
    .filter((city) => cityMap.has(city));

  return (
    <div className="space-y-4 relative top-[200px]">
      {renderedCities.map((city, idx) => {
        const entry = cityMap.get(city)!;
        return (
          <div key={city}>
            <h2 className="font-bold text-lg mb-1">
              {idx + 1}. {city}
            </h2>
            <div>
              <strong>Cuisines:</strong>{" "}
              {Array.from(entry.cuisines).join(", ") || "—"}
            </div>
            <div>
              <strong>Menu categories & dishes:</strong>
              <ul className="ml-4 list-disc">
                {[...entry.categories.entries()].map(([cat, dishMap]) => (
                  <li key={cat}>
                    <span className="font-semibold">{cat}:</span>
                    <ul className="ml-4 list-square">
                      {[...dishMap.entries()].map(
                        ([dishName, { price, veg_or_non_veg }]) => (
                          <li key={dishName}>
                            {dishName} — ₹{price} ({veg_or_non_veg})
                          </li>
                        )
                      )}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}

      {/* 4️⃣ Load more button */}
      {currentBatchIndex < cityBatches.length - 1 && (
        <button
          onClick={() => setCurrentBatchIndex((prev) => prev + 1)}
          className="block mx-auto mt-10 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Load More Cities
        </button>
      )}
    </div>
  );
}
