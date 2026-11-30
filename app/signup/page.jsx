"use client";
import supabase from "@/config/supabaseClient";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaTwitter } from "react-icons/fa";
import { useRouter } from "next/navigation";
export default function Signup() {
  let router = useRouter();
  let [formdata, setformdata] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setformdata((prev) => ({ ...prev, [name]: value }));
  };
  let handleSignin = async (e) => {
    try {
      e.preventDefault();
      let { data, error } = await supabase.auth.signUp({
        password: formdata.password,
        email: formdata.email,
        options: {
          data: {
            full_name: formdata.name,
          },
        },
      });
      if (data?.session) {
        router.push('/dashboard');
      } else {
        alert(error.message);
      }
    } catch (error) {
      console.log("error in the api ");
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 min-h-screen">
        {/* form div */}
        <div className="flex justify-center items-center">
          <div className="text-center flex flex-col gap-5 px-10 sm:px-20">
            <div className=" flex justify-center items-center">
              <Image
                src="/signup/Gemini_Generated_Image_8uax0a8uax0a8uax.jpg"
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
            <form onSubmit={handleSignin} className="flex flex-col gap-4 ">
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={formdata.name}
                required
                onChange={handleChange}
                className="w-full border-[1px] border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-[2px] focus:ring-[#5B4FF5]"
              />
              <input
                type="text"
                placeholder="Email Address"
                name="email"
                required
                value={formdata.email}
                onChange={handleChange}
                className="w-full border-[1px] border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-[2px] focus:ring-[#5B4FF5]"
              />
              <input
                type="password"
                placeholder="Password(12 + characters please)"
                name="password"
                required
                onChange={handleChange}
                value={formdata.password}
                className="w-full border-[1px] border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-[2px] focus:ring-[#5B4FF5]"
              />
              <input
                type="submit"
                value="Create account"
                className="bg-[#5423E7] hover:bg-[#7047EB] text-white w-full py-3 rounded-xl font-bold "
              />
            </form>
            <p>
              Signing up for a Lemon Squeezy account means you agree to the
              <Link href="#" className="text-[#5423E7] hover:text-[black]">
                {" "}
                Privacy Policy
              </Link>
              ,
              <Link href="#" className="text-[#5423E7] hover:text-[black]">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="text-[#5423E7] hover:text-[black]">
                Affiliate Terms
              </Link>
              .
            </p>
            <p>
              Already signed up?{" "}
              <Link href="#" className="text-[#5423E7] hover:text-[black]">
                Sign up
              </Link>
            </p>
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
              “I made my first $99/yr sale within the first hour of setup!
              Finally, an all-in-one solution for makers with multiple products,
              with the ability to sell with both subscription and one-off
              pricing. Incredible.”
            </p>
            <div className="flex gap-5 items-center ">
              <div className="relative ">
                <Image
                  src="/signup/avatar-rob.jpg"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
              </div>
              <div>
                <h1>Rob Hop</h1>
                <p className="leading-4">onepagelove.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
