"use client";
import { useState } from "react";
import { HideIcon, ShowIcon } from "./muiComp";
import { useRouter } from "next/navigation";
import { LoginUser } from "@/lib/loginuser";

const SignInForm = () => {
  const [visibility, setVisibility] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await LoginUser(identifier, password);
      router.push("/");
    } catch {
      setError("Server error.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <form className="text-lg flex flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email" className="block mb-2 text-gray-900 ">
          Email / Username / Phone
        </label>
        <input
          type="text"
          name="email"
          id="email"
          onChange={(e) => setIdentifier(e.target.value)}
          className=" py-2 px-4 bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full  "
          placeholder="name@xyz.com or username"
          required
        />
      </div>
      <div>
        <label htmlFor="password" className="block mb-2 text-gray-900 ">
          Password
        </label>
        <div className="flex gap-4">
          <input
            type={visibility ? "text" : "password"}
            name="password"
            id="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder={visibility ? "ex-12345678" : "••••••••••"}
            className="py-2 px-4 bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full"
            required
          />

          <div
            onClick={() => setVisibility(!visibility)}
            className=" p-2 cursor-pointer border border-gray-300 text-gray-500 rounded-lg"
          >
            {visibility ? <ShowIcon /> : <HideIcon />}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            className="w-4 h-4 border cursor-pointer border-gray-300 rounded focus:ring-3 focus:ring-primary-300"
          />
          <label className="text-sm text-gray-500">Remember me</label>
        </div>
        <a
          href="#"
          className="text-sm font-medium text-primary-600 hover:underline"
        >
          Forgot password?
        </a>
      </div>
      {error && (
        <p className="text-sm text-red-600 font-medium text-center">{error}</p>
      )}
      <button
        type="submit"
        className="w-full cursor-pointer bg-red-300 rounded-full py-2 hover:bg-red-400 active:bg-red-500"
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
};

export default SignInForm;
