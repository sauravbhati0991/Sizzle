import landPageData from "@/data/landPageData";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, AnimatedText } from "./clientCom/muiComp";

const LandPage = () => {
  const data = landPageData;

  return (
    <div className="relative  top-[125px] pb-[75px] flex flex-col gap-y-20 w-[95%] mx-[2.5%]">
      {data.map((comp, index) => (
        <div
          key={index}
          className="w-full py-10 bg-white shadow-2xl rounded-2xl overflow-hidden relative"
        >
          <div
            className={`flex h-full flex-col md:flex-row justify-between items-center w-full ${
              comp.LR ? "md:flex-row" : "md:flex-row-reverse"
            } px-10`}
          >
            <div className="flex relative gap-3 justify-center flex-col items-center text-wrap text-left pb-[50px]">
              <div className="text-4xl md:text-5xl">
                <AnimatedText tagLine={comp.tagLine} />
              </div>
              <p className="p-2">{comp.des}</p>
              <div className="group shadow-lg absolute liquid px-2 left-0 bottom-0 border-[1px] cursor-pointer flex justify-center items-center rounded-md">
                <Link href={comp.route} className="flex p-1">
                  {comp.bnt}
                  <span className="hidden group-hover:block">
                    <ArrowRight />
                  </span>
                </Link>
              </div>
            </div>
            <div className={`hidden md:block`}>
              <Image
                src={comp.image1}
                alt="Burger"
                width={385}
                height={350}
                className="object-cover"
              />
            </div>
            <div className="md:hidden mt-5 w-full min-w-[320px]">
              <div className="flex w-full justify-evenly items-center gap-4">
                <Image
                  src={comp.image2}
                  alt="Image 1"
                  width={150}
                  height={100}
                  className="object-cover"
                />
                <Image
                  src={comp.image1}
                  alt="Image 2"
                  width={150}
                  height={100}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LandPage;
