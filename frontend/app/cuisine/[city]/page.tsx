import Main from "@/components/main";
import { fetchResCui } from "@/lib/fetchResCui";
import { notFound } from "next/navigation";

const OrderFood = async ({ params }: { params: { city: string } }) => {
  const { city } = await params;
  const data = await fetchResCui(city);
  if (!data || data.length === 0) return notFound();
  return <Main rescui={data} city={city} bool={false} />;
};

export default OrderFood;
