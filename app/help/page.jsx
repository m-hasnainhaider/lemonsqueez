"use client";
import { IoMdArrowForward } from "react-icons/io";
import Image from "next/image";

import { useState } from "react";
import { FaPlus } from "react-icons/fa";

const faqs = [
  {
    question: "Do I need a credit card to sign up?",
    answer:
      "Nope. You can sign up for Lemon Squeezy and take it for a test drive for free — no strings attached, no card required. If you choose to upgrade to a paid plan later, you will enter your payment app.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. There's no lock-in — you can cancel your subscription whenever you like and you won't be charged again.",
  },
  {
    question: "Can I sell subscriptions?",
    answer:
      "Yes. Lemon Squeezy supports one-off payments as well as recurring subscriptions, so you can sell however fits your product best.",
  },
];
export default function Help() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <>
      <section className="bg-[#5B4FF5] h-screen flex justify-center items-center flex-col gap-2">
        <h1 className="text-8xl text-white">Help Center</h1>
        <p className="text-[#B5A0F5] text-xl">
          Explore the answers you need, chat with our self-service
          <br />
          AI assistant or get in touch with Lemon Squeezy directly.
        </p>
      </section>
      <section className="bg-[#FEECFB] px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#E445CA] text-sm font-semibold mb-2 tracking-wider">
            FAQ's For merchants
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-137.5 sm:leading-15 font-sans">
            <h1>There are no silly questions — ask away, we’re all ears</h1>
          </div>
          <div className="sm:px-10 text-xl flex flex-col gap-2 justify-center items-center">
            <p className="text-[#757590]">
              We get it. Committing to a new payment platform can be a tough
              decision. Below are some of the most popular questions when
              deciding whether or not Lemon Squeezy is suitable for you.
            </p>
          </div>
        </div>
      </section>
      <section className="w-full bg-pink-50 px-6 py-16 sm:px-10">
        <div>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl transition-colors duration-300 ${
                  isOpen ? "bg-white" : ""
                } border-b border-pink-200 last:border-b-0`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-6 text-left transition-colors hover:bg-white"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-sm text-fuchsia-500 font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-xl transition-colors duration-300 ${
                        isOpen
                          ? "font-medium text-fuchsia-600"
                          : "text-gray-900"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </span>
                  <FaPlus
                    className={`shrink-0 text-fuchsia-400 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>

                {/* Smooth Collapsible Content Container */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6">
                      <p className=" text-[18px] leading-relaxed text-gray-500">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="bg-[#FEECFB] relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h1 className="text-4xl sm:text-5xl font-bold">Help docs</h1>
          <p className="text-[#7B7B95] text-justify text-xl">
            We’ve put together an extensive collection of help docs that give
            you the full run down of how to use Lemon Squeezy, and to assist you
            with implementation.
          </p>
          <div>
            <button
              className="bg-white text-black flex gap-2 justify-center items-center
                               text-[18px] font-medium px-6 py-3 rounded-full
                            hover:bg-amber-300 transition-all duration-300 mx-auto lg:mx-0"
            >
              View Docs
              <IoMdArrowForward />
            </button>
          </div>
        </div>
        <div className="bg-[#FCC5F3] pl-20 pt-20 overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-61.5 ">
            <Image
              src="/help/6604fccf8b2c25155bb2c77d_Help-01-p-800.png"
              alt="Feature image overview"
              fill
              className="object-cover rounded-tl-xl"
            />
          </div>
        </div>
      </section>
      <section className="bg-[#FEECFB] relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h1 className="text-4xl sm:text-5xl font-bold">API reference</h1>
          <p className="text-[#7B7B95] text-justify text-xl">
            Find exactly what you need to make the most of the Lemon Squeezy
            API, or download packages that make it easier to work with the API
            in your own app.
          </p>
          <div>
            <button
              className="bg-white text-black flex gap-2 justify-center items-center
                               text-[18px] font-medium px-6 py-3 rounded-full
                            hover:bg-amber-300 transition-all duration-300 mx-auto lg:mx-0"
            >
              View Api Reference
              <IoMdArrowForward />
            </button>
          </div>
        </div>
        <div className="bg-[#F87CE4] pl-20 pt-20 overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-61.5 ">
            <Image
              src="/help/6604fcdc76fbd4e77d61230e_Help-02-p-800.png"
              alt="Feature image overview"
              fill
              className="object-cover rounded-tl-xl"
            />
          </div>
        </div>
      </section>
      <section className="bg-[#FEECFB] relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h1 className="text-4xl sm:text-5xl font-bold">Guides + Tuts</h1>
          <p className="text-[#7B7B95] text-justify text-xl">
            Dive a little deeper and explore our selection of helpful guides and
            tutorials to get a better sense of how best to use Lemon Squeezy
            with your business.
          </p>
          <div>
            <button
              className="bg-white text-black flex gap-2 justify-center items-center
                               text-[18px] font-medium px-6 py-3 rounded-full
                            hover:bg-amber-300 transition-all duration-300 mx-auto lg:mx-0"
            >
              View Guides
              <IoMdArrowForward />
            </button>
          </div>
        </div>
        <div className="bg-[#FCC5F3] pl-20 pt-20 overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-61.5 ">
            <Image
              src="/help/660d7f93830a5fa87fa03214_Help-03-p-800.png"
              alt="Feature image overview"
              fill
              className="object-cover rounded-tl-xl"
            />
          </div>
        </div>
      </section>
      <section className="bg-[#FEECFB] relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h1 className="text-4xl sm:text-5xl font-bold">Send us a message</h1>
          <p className="text-[#7B7B95] text-justify text-xl">
            If you have questions about Lemon Squeezy please reach out at any
            time and contact us directly via email. Please allow a few business
            days for a reply.
          </p>
          <div>
            <button
              className="bg-white text-black flex gap-2 justify-center items-center
                               text-[18px] font-medium px-6 py-3 rounded-full
                            hover:bg-amber-300 transition-all duration-300 mx-auto lg:mx-0"
            >
              Message Us
              <IoMdArrowForward />
            </button>
          </div>
        </div>
        <div className="bg-[#FA99EA] pl-20 pt-20 overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-61.5 ">
            <Image
              src="/help/6605841d9e283c1c4f4fe8aa_Help-05-p-800.png"
              alt="Feature image overview"
              fill
              className="object-cover rounded-tl-xl"
            />
          </div>
        </div>
      </section>
      <section className="grid grid-cols-1 sm:grid-cols-2 bg-[#5423E7]  px-5  sm:px-20 py-25">
        <div className="flex gap-3 flex-col justify-center ">
          <span className="text-[#F9BC39]">elevate your business</span>
          <h1 className="text-3xl sm:text-5xl sm:w-125 font-semibold text-white">
            Take your business to the next level with Lemon Squeezy
          </h1>
        </div>
        <div className="flex items-end mt-5 sm:mt-0">
          <div className="flex  sm:justify-end w-full">
            <button
              className="bg-white text-black flex gap-2 justify-center items-center
                     text-sm font-medium px-2 py-1 sm:px-6 sm:py-3 rounded-full
                     hover:bg-[#FFC233] hover:gap-3 transition-all duration-300  lg:mx-0"
            >
              Get started
              <IoMdArrowForward />
            </button>
          </div>
        </div>
      </section>
      {/*  */}
      <div className="w-full">
        <Image
          src="/home/63526aed1b59e32ca934b8ec_orders-p-500.jpg"
          alt="MoR Ebook Web Preview"
          width={500}
          height={500} // Replace with actual original image height
          className="w-full h-auto"
        />
      </div>
    </>
  );
}
