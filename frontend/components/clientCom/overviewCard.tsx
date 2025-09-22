"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Props {
  field: boolean;
  wrap: boolean;
  data?: {
    name: string;
    rating: string;
    cuisine: string;
    restaurant_id: number;
    rating_count: string;
  }[];
}

const OverviewCard = ({ field, wrap, data }: Props) => {
  const [cuisineMap, setCuisineMap] = useState<Map<string, string[]>>(
    new Map()
  );

  const params = useParams();
  const city = params?.city as string;

  useEffect(() => {
    if (data?.length) {
      const tempCuisineMap = new Map<string, string[]>();
      data.forEach((r) => {
        r.cuisine.split(",").forEach((c) => {
          const cuisine = c.trim();
          if (!tempCuisineMap.has(cuisine)) {
            tempCuisineMap.set(cuisine, []);
          }
          tempCuisineMap.get(cuisine)?.push(r.name);
        });
      });
      setCuisineMap(tempCuisineMap);
    }
  }, [data]);
  return (
    <div
      className={`flex ${
        wrap ? "flex-nowrap " : "flex-wrap gap-x-2 gap-y-6"
      } justify-center items-center`}
    >
      {field
        ? data?.map((r, index) => (
            <div key={r.restaurant_id} className="inline-block px-3">
              <Link href={`/restaurants/${city}/${r.restaurant_id}`}>
                <div className="w-64 h-64 max-w-xs cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out bg-red-100">
                  <div className=" relative h-40 w-full rounded-b-3xl bg-white">
                    <Image
                      src={`/restaurant${(index % 2) + 1}.png`}
                      alt="Jodhpur" ///////////////////////////////////////////////////////////////////////////////////
                      fill
                      className="object-contain rounded-b-3xl"
                    />
                  </div>
                  <div className="px-4 h-20 my-2 flex flex-col justify-evenly">
                    <p className="font-semibold text-lg capitalize truncate">
                      {r.name.toLowerCase()}
                    </p>
                    <p className="text-sm text-gray-500">{r.cuisine}</p>
                    <p className="text-sm text-yellow-500">
                      ⭐ {r.rating}/5 ({r.rating_count})
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))
        : Array.from(cuisineMap.entries()).map(([r, c], index) => (
            <div key={index} className="inline-block px-3">
              <Link href={`/cuisine/${city}/${r}`}>
                <div className="w-64 h-64 max-w-xs cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out bg-red-100">
                  <div className=" relative h-40 w-full rounded-b-3xl bg-white">
                    <Image
                      src={`/${r}.png`}
                      alt={r}
                      fill
                      className="object-contain rounded-b-3xl"
                    />
                  </div>
                  <div className="px-4 h-20 my-2 flex flex-col justify-evenly">
                    <p className="font-semibold text-lg capitalize">
                      {r.toLowerCase()}
                    </p>
                    <p className="text-gray-500 text-xs text-wrap capitalize overflow-auto hide-scroll-bar">
                      {c.map((restaurant, index) => (
                        <span key={index} className="capitalize text-wrap">
                          {restaurant.toLowerCase()}
                          {index !== c.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
    </div>
  );
};

export default OverviewCard;
