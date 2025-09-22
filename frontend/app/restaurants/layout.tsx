import NavBar from "@/components/navbar";
import SearchBar from "@/components/searchBar";

export default function RestaurantLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <NavBar />
      <SearchBar />
      {children}
    </>
  );
}
