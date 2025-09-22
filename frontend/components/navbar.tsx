import Image from "next/image";
import NavList from "./clientCom/navList";
import Link from "next/link";
import NavScroll from "./clientCom/navScroll";
import Location from "./clientCom/location";
import { fetchMeNav } from "@/lib/fetchMeNav";
import ProfileOp from "./clientCom/profileOp";

interface MeDetail {
  username: string;
  city: string;
  tempCity: string;
}

const NavBar = async () => {
  const Detail: MeDetail = await fetchMeNav();
  return (
    <div className="fixed  z-2 h-[60px] w-full flex py-[0.2rem] px-[0.4rem] justify-between items-center">
      <div className="absolute w-full h-full -z-1 pointer-events-none">
        <NavScroll />
      </div>
      <div className="flex items-center justify-between h-full min-w-[25%] smd:min-w-[15%]">
        <div className="relative hidden smd:block h-full w-[120px] cursor-pointer">
          <Link href="/">
            <Image src="/logo.svg" alt="Sizzle" fill />
          </Link>
        </div>
        <div className=" cursor-pointer flex justify-center px-2 items-center h-full pl-2">
          <div className=" box-border p-[2px] cursor-pointer">
            <Location />
          </div>
        </div>
      </div>
      <div className="relative smd:hidden w-[100px] h-full smd:w-[120px] cursor-pointer">
        <Link href="/">
          <Image src="/logo.svg" alt="Sizzle" fill />
        </Link>
      </div>
      <div className="h-full hidden smd:block min-w-[50%]">
        <NavList />
      </div>
      {Detail ? (
        <ProfileOp username={Detail.username} />
      ) : (
        <div className="liquid h-full bg-white min-w-[25%] border border-gray-300 shadow-md cursor-pointer smd:min-w-[10%]   px-2  text-base  text-black rounded-lg overflow-hidden transition-all duration-300 ease">
          <Link
            href="/signin"
            className="h-full w-full  flex justify-evenly items-center"
          >
            Signin
          </Link>
        </div>
      )}
      <div className=" smd:hidden px-1 xs:px-3 min-w-[320px] bg-gray-100 fixed left-0 bottom-0 backdrop-blur-xl mx-auto w-full flex h-[60px] justify-evenly items-center">
        <NavList />
      </div>
    </div>
  );
};

export default NavBar;
