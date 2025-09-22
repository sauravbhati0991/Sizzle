"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "./muiComp";
import { gql, useLazyQuery } from "@apollo/client";
import debounce from "lodash/debounce";
import { useCityStore } from "@/store/CityStore";

const INFINITE_CITIES = gql`
  query InfiniteCities($input: CityName!) {
    infiniteCities(input: $input) {
      cityname {
        city
      }
      hasMore
      nextCursor
    }
  }
`;

const Location = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [hasMore, setHasMore] = useState(true);
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const [cities, setCities] = useState<{ city: string }[]>([]);
  const { currentCity, setCurrentCity } = useCityStore();
  const [fetchCities, { loading }] = useLazyQuery(INFINITE_CITIES, {
    fetchPolicy: "network-only",
    onCompleted: (res) => {
      const newCities = res?.infiniteCities?.cityname || [];
      setCities((prev) => (cursor ? [...prev, ...newCities] : newCities));
      setCursor(res.infiniteCities?.nextCursor);
      setHasMore(res.infiniteCities?.hasMore);
    },
  });

  const dropdownRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const toggleDropDown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const delayedFetch = debounce(() => {
      setCursor(undefined);
      fetchCities({
        variables: {
          input: {
            take: 10,
            cursor: undefined,
            search: search.trim() || undefined,
          },
        },
      });
    }, 300);
    delayedFetch();
    return () => delayedFetch.cancel();
  }, [search, fetchCities]);

  useEffect(() => {
    if (!loaderRef.current || !hasMore) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasMore) {
        fetchCities({
          variables: {
            input: {
              take: 10,
              cursor,
              search: search.trim() || undefined,
            },
          },
        });
      }
    });

    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [cursor, hasMore, fetchCities, search]);

  return (
    <div className="flex items-center justify-center">
      <div className="relative group " ref={dropdownRef}>
        <button
          onClick={toggleDropDown}
          className="liquid inline-flex cursor-pointer justify-center w-full px-2 py-2 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none"
        >
          <span className="mr-1  mt-0.5">{currentCity}</span>
          <div
            className={` transition-transform duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          >
            <ArrowUp size="medium" />
          </div>
        </button>
        <div
          className={`absolute min-w-[150px] text-sm left-0 mt-2 transform transition-all duration-400 ease-in-out origin-top ${
            isOpen
              ? " opacity-100 scale-100 visible"
              : " opacity-0 scale-60 invisible pointer-events-none"
          } rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 p-1 space-y-1`}
        >
          <input
            className="block w-full px-4 py-2 text-gray-800 border rounded-md  border-gray-300 focus:outline-none"
            type="text"
            placeholder="Search City..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="w-full max-h-[150px] hide-scroll-bar smd:max-h-[161px] overflow-auto">
            {cities.map((c: { city: string }, idx: number) => (
              <div
                key={idx}
                onClick={() => {
                  setCurrentCity(c.city);
                  toggleDropDown();
                }}
                className="block px-4 py-1.5 text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer rounded-md"
              >
                {c.city}
              </div>
            ))}
            {loading && <p className="px-4">Loading...</p>}
            <div ref={loaderRef} className="h-[1px]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
