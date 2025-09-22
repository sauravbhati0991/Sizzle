import Image from "next/image";
import { AnimatedText } from "./clientCom/muiComp";
import MenuList from "./menuList";

interface Restaurant {
  name: string;
  rating: string;
  rating_count: string;
  address: string;
  city: string;
}

interface DishDetail {
  price: number;
  veg_or_non_veg: string;
}

interface Menu {
  restaurant_id: number;
  menu: Record<string, Record<string, DishDetail>>;
}

const ResMain = ({
  restaurant,
  menu,
}: {
  restaurant: Restaurant;
  menu: Menu;
}) => {
  return (
    <div className=" relative top-[130px] rounded-3xl mx-4">
      <div className="flex flex-col md:flex-row gap-10 pb-10 justify-evenly items-center rounded-3xl ">
        <div className="bg-red-300 rounded-2xl shadow-lg overflow-hidden">
          <Image
            src={
              menu.restaurant_id % 2 ? "/restaurant1.png" : "/restaurant2.png"
            }
            alt={restaurant.name}
            height={400}
            width={500}
            className="object-contain rounded-4xl bg-red-300"
          />
        </div>
        <div className=" flex flex-col sm:flex-row gap-10 text-lg text-red-400 md:flex-col justify-evenly items-center sm:items-start">
          <div className="shadow-lg rounded-2xl p-4 bg-white">
            <div className=" text-2xl text-nowrap">
              <AnimatedText tagLine={restaurant.name.toUpperCase()} />
            </div>
            <p>
              <span className="font-bold">City</span>: {restaurant.city}
            </p>
            <p className="text-nowrap">
              <span className="font-bold">{restaurant.rating}/5</span> ⭐ (
              {restaurant.rating_count})
            </p>
          </div>
          <div className="shadow-lg rounded-2xl p-4 md:max-w-[400px] bg-white">
            <p className="font-bold">Cuisine:</p>
            {Object.entries(menu.menu).map(
              (
                [category, dishes]: [string, Record<string, DishDetail>],
                index
              ) => (
                <span key={category}>
                  {category} ({Object.entries(dishes).length})
                  {index === Object.entries(menu.menu).length - 1 ? "." : ", "}
                </span>
              )
            )}
          </div>
        </div>
      </div>
      <MenuList menu={menu} />
    </div>
  );
};

export default ResMain;
