import ResMain from "@/components/resMain";
import { fetchMenuByResId } from "@/lib/fectchmenuByResId";
import { fetchRestaurantDetail } from "@/lib/fetchRestaurant";

interface Props {
  params: { res_id: string };
}

const RestaurantPage = async ({ params }: Props) => {
  const { res_id } = await params;
  const ResId = Number(res_id);
  const [restaurant, menu] = await Promise.all([
    fetchRestaurantDetail(ResId),
    fetchMenuByResId(ResId),
  ]);

  return <ResMain restaurant={restaurant} menu={menu} />;
};

export default RestaurantPage;
