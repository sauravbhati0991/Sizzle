import MainSlider from "@/components/clientCom/mainSlider";
import LandPage from "@/components/landingPage";
import NavBar from "@/components/navbar";
import SearchBar from "@/components/searchBar";

const HomePage = () => {
  return (
    <div className="w-full">
      <NavBar />
      <SearchBar />
      <MainSlider />
      <LandPage />
    </div>
  );
};

export default HomePage;
