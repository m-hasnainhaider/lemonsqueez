"use client";
import Image from "next/image";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { FaTwitter } from "react-icons/fa";
import { useState } from "react";
// import supabase from "@/config/supabaseClient";
import { useRouter } from "next/navigation";
export default function Login() {
  const router=useRouter();
  const [formdata, setformdata] = useState({ email: "", password: "" });
  const handleChange = (e) => {
    let { name, type, value, checked } = e.target;
    setformdata((pre) => ({
      ...pre,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  // const loginNow = async (e) => {
  //   try {
  //     e.preventDefault();
  //     let { data, error } = await supabase.auth.signInWithPassword({
  //       email: formdata.email,
  //       password: formdata.password,
  //     });
  //     if(data?.session){
  //       router.refresh()
  //       router.push('/dashboard');
  //     }
  //     else{
  //       alert(error.message);
  //     }
  //   } catch (error) {
  //     console.log("Error in the api")
  //   }
  // };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 min-h-screen">
        {/* form div */}
        <div className="flex justify-center items-center">
          <div className="text-center flex flex-col gap-5 px-10 sm:px-20">
            <div className=" flex justify-center items-center">
              <Image
                src="/signup/Gemini_Generated_Image_8uax0a8uax0a8uax.jpg"
                alt='lemonsqueez'
                width={20}
                height={20}
              />
            </div>
            <h1 className="text-2xl">Sign up to Lemon Squeezy</h1>
            <div className="  flex justify-center gap-3 flex-wrap">
              <button
                className="border-[#D3D3D6]
               border-[1px] px-10 py-2 rounded-sm text-sm 
               font-sans w-full sm:w-auto flex items-center gap-3"
              >
                <FcGoogle className=" text-xl" /> Sign Up With Google
              </button>
              <button
                className="border-[#D3D3D6]
               border-[1px] px-10 py-2 rounded-sm text-sm 
               font-sans w-full sm:w-auto flex items-center gap-3"
              >
                <FaTwitter className="text-[#00ACFF] text-xl" /> Sign Up With
                Google
              </button>
            </div>
            <div className="relative flex items-center justify-center my-6">
              <div className="border-t border-gray-200 w-full"></div>
              <span className="bg-white px-3 text-sm text-[black] absolute">
                Or
              </span>
            </div>
            <form onSubmit={loginNow} className="flex flex-col gap-4 ">
              <input
                type="text"
                placeholder="Email Address"
                name="email"
                value={formdata.email}
                required
                onChange={handleChange}
                className="w-full border border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-[2px] focus:ring-[#5B4FF5]"
              />
              <input
                type="password"
                placeholder="Password"
                name="password"
                required
                value={formdata.password}
                onChange={handleChange}
                className="w-full border border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-[2px] focus:ring-[#5B4FF5]"
              />
              <input
                type="submit"
                value="Sign in"
                className="bg-[#5423E7] hover:bg-[#7047EB] text-white w-full py-3 rounded-xl font-bold "
              />
            </form>
            <div className="text-sm">
              <Link href="#" className="text-[#5423E7] hover:text-[black]">
                {" "}
                Forgot your password?
              </Link>
              <Link
                href="/signup"
                className="text-[#5423E7] hover:text-[black]"
              >
                Sign up
              </Link>{" "}
              <Link href="#" className="text-[#5423E7] hover:text-[black]">
                Customer Dashboard
              </Link>
            </div>
          </div>
        </div>

        {/* review div */}
        <div
          className=" justify-center items-center hidden sm:flex"
          style={{
            backgroundImage:
              "url(/signup/Gemini_Generated_Image_46lvpa46lvpa46lv.jpg)",
            backgroundSize: "cover", // Optionally adjust background scaling
          }}
        >
          <div
            className=" bg-white p-5 max-w-[350px] h-[400px] flex flex-col justify-between
           leading-8 text-[18px] border-b-3 border-[#F75FDE]"
          >
            <p>
              “Imagine having a team of designers, developers, email marketers,
              and tax accountants behind you. That’s how Lemon Squeezy feels,
              letting you focus on creating your digital products.”
            </p>
            <div className="flex gap-5 items-center ">
              <div className="relative ">
                <Image
                  src="/signup/avatar-shahadat.jpg"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
              </div>
              <div>
                <h1>Shahadat Rahman</h1>
                <p className="leading-4 text-sm text-gray-500">@HiShahadat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
