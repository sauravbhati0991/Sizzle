import SearchBox from "./clientCom/searchbox";

const SearchBar = () => {
  return (
    <div className="relative bg-white">
      <div className="absolute top-[70px] left-1/2 -translate-x-1/2 rounded-t-lg z-1 backdrop-blur-md shadow-md sm:left-auto sm:right-[100px] sm:translate-x-0">
        <SearchBox />
      </div>
    </div>
  );
};

export default SearchBar;
