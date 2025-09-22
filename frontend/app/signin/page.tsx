import { WestArrow } from "@/components/clientCom/muiComp";
import SignInForm from "@/components/clientCom/SignInForm";
import Image from "next/image";
import Link from "next/link";

const SignInPage = () => {
  return (
    <div className=" h-full flex justify-center items-center">
      <div className=" bg-white rounded-lg shadow-lg p-4">
        <Link
          href="\"
          className=" bg-gray-100 cursor-pointer py-2 px-4 shadow-sm rounded-lg liquid"
        >
          <WestArrow /> Home
        </Link>
        <div className="flex items-center justify-center mx-auto my-2">
          <Link href="\" className="flex items-center mb-6">
            <Image
              src="/logo.svg"
              alt="logo"
              width={150}
              height={32}
              className="object-contain"
            />
          </Link>
        </div>
        <div className="p-6 mt-4 flex flex-col gap-4">
          <p className="text-2xl px-10 font-bold">Sign in to your account</p>
          <SignInForm />
          <p className="text-sm font-light text-gray-500  ">
            Don’t have an account yet?{" "}
            <Link
              href="\signup"
              className="font-medium text-primary-600 hover:underline "
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
