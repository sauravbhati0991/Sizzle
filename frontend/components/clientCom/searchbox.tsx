"use client";
import { Searchicon } from "./muiComp";

const SearchBox = () => {
  return (
    <div className=" bg-white relative w-[300px]">
      <input
        placeholder="Search Restaurants or Food..."
        className="peer min-w-full p-[10px] pr-[50px] focus:border-[#fd6b6b] text-base outline-none bg-transparent transition-colors duration-300 border-b-2 border-b-[#ccc]"
        type="text"
      />
      <div className="absolute min-w-full bottom-0 left-0 h-[2px] w-full transform scale-x-0 transition-transform duration-300 bg-[#fa1f17] peer-focus:scale-x-100"></div>
      <div className="absolute bottom-0 rounded-t-lg left-0 h-full w-0 bg-[#ff63631a] transition-all duration-300 peer-focus:w-full"></div>
      <div className="absolute bottom-0 rounded-t-lg right-0 h-full w-0 bg-[#d2121238] transition-all duration-300 peer-focus:w-[45px]"></div>
      <div className="absolute w-[50px] h-[45px] -right-[10px] top-[60%] cursor-pointer -translate-y-[50%] text-[#ccc] transition-colors duration-300 peer-focus:text-[#fa1f17]">
        <Searchicon />
      </div>
    </div>
  );
};

export default SearchBox;
