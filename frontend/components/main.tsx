import { AnimatedText } from "./clientCom/muiComp";
import OverviewCard from "./clientCom/overviewCard";
import SliderH from "./clientCom/sliderH";

interface CityRestaurant {
  name: string;
  rating: string;
  cuisine: string;
  restaurant_id: number;
  rating_count: string;
}

const Main = ({
  rescui,
  city,
  bool,
}: {
  rescui: CityRestaurant[];
  city: string;
  bool: boolean;
}) => {
  return (
    <div className="relative top-[125px] w-[95%] mx-[2.5%] pb-20">
      <div className="flex bg-white flex-col gap-y-3 w-full py-10 justify-center items-center shadow-2xl rounded-2xl mb-12">
        <div className="text-red-400 w-full px-10 text-3xl">
          <AnimatedText
            tagLine={bool ? "Pick Your Restuarnat!" : "Pick Your Cuisine!"}
          />
        </div>
        <OverviewCard field={bool} wrap={false} data={rescui} />
      </div>
      <div className="relative w-full shadow-2xl rounded-2xl overflow-hidden">
        <SliderH
          heading={`Explore ${bool ? "Cuisine" : "Restaurant"} in ${city}`}
          field={!bool}
          data={rescui}
        />
      </div>
    </div>
  );
};

export default Main;
