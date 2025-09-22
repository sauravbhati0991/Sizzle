"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";

const RestaurantTwoToneIcon = dynamic(
  () => import("@mui/icons-material/RestaurantTwoTone"),
  { ssr: false }
);

const StorefrontTwoToneIcon = dynamic(
  () => import("@mui/icons-material/StorefrontTwoTone"),
  { ssr: false }
);

const HomeTwoToneIcon = dynamic(
  () => import("@mui/icons-material/HomeTwoTone"),
  { ssr: false }
);

const LocalMallTwoToneIcon = dynamic(
  () => import("@mui/icons-material/LocalMallTwoTone"),
  { ssr: false }
);

const NavList = () => {
  const route = usePathname().split("/")[1] || "home";

  return (
    <ul className="flex w-full items-center justify-between h-full">
      {[
        {
          name: "Home",
          href: "/",
          id: "home",
          icon: <HomeTwoToneIcon fontSize="small" />,
        },
        {
          name: "Restaurants",
          href: "/restaurants/Jodhpur",
          id: "restaurants",
          icon: <StorefrontTwoToneIcon fontSize="small" />,
        },
        {
          name: "Cuisine",
          href: "/cuisine/Jodhpur",
          id: "cuisine",
          icon: <RestaurantTwoToneIcon fontSize="small" />,
        },
        {
          name: "My Orders",
          href: "/myOrders",
          id: "myOrders",
          icon: <LocalMallTwoToneIcon fontSize="small" />,
        },
      ].map((item) => (
        <li
          key={item.name}
          id={item.id}
          className={`rounded-lg ${
            route === item.id ? "bg-red-400 text-white" : ""
          }`}
        >
          <Link
            href={`${item.href}`}
            className="liquid py-1 px-2 text-base bg-transparent rounded-lg cursor-pointer overflow-hidden flex flex-col h-full justify-center items-center transition-all duration-100 ease"
          >
            {item.icon}
            <span className="box-border text-nowrap p-[2px]">{item.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavList;
