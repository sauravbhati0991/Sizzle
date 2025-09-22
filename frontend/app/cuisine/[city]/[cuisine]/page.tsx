import CuisineMain from "@/components/cuisineMain";
import { fetchResByCuisine } from "@/lib/fetchResByCui";

interface Props {
  params: { city: string; cuisine: string };
}

const CuisinePage = async ({ params }: Props) => {
  const { cuisine, city } = await params;
  const decodedCuisine = decodeURIComponent(cuisine);
  const decodedCity = decodeURIComponent(city);
  const restaurants = await fetchResByCuisine(decodedCuisine, decodedCity);
  return (
    <CuisineMain
      restaurants={restaurants}
      cuisine={decodedCuisine}
      city={decodedCity}
    />
  );
};
export default CuisinePage;
