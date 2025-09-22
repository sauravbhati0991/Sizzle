import Image from "next/image";
import { AnimatedText } from "./clientCom/muiComp";
import Link from "next/link";

interface Restaurants {
  name: string;
  restaurant_id: number;
}

const CuisineMain = ({
  restaurants,
  cuisine,
  city,
}: {
  restaurants: Restaurants[];
  cuisine: string;
  city: string;
}) => {
  return (
    <div className="relative top-[130px] rounded-3xl mx-4">
      <div className="flex flex-col md:flex-row gap-10 pb-10 justify-evenly items-center rounded-3xl ">
        <div className="bg-red-300 rounded-2xl shadow-lg overflow-hidden">
          <Image
            src={`/${cuisine}.png`}
            alt={cuisine}
            height={400}
            width={500}
            className="object-contain rounded-4xl bg-red-300"
          />
        </div>
        <div className="text-lg text-red-400">
          <div className="shadow-lg rounded-2xl p-4 md:max-w-[400px] bg-white">
            <div className="text-2xl text-nowrap">
              <AnimatedText tagLine={`Restaurants With ${cuisine}:`} />
            </div>
            {restaurants.map((r) => (
              <div
                key={r.restaurant_id}
                className=" capitalize hover:underline cursor-pointer"
              >
                <Link href={`/restaurants/${city}/${r.restaurant_id}`}>
                  {r.name.toLowerCase()}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CuisineMain;
