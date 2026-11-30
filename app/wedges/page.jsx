import { IoMdArrowForward } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import Image from "next/image";
import WedgesMarque from "@/components/wedges_marque/page";
import WedgesMarqueTwo from "@/components/wedges_marque_two/page";
import { FaArrowDown } from "react-icons/fa6";
export default function Wedges() {
  return (
    <>
      <section className="bg-[#5B4FF5] pt-20">
        <div className=" text-center max-w-5xl mx-auto flex flex-col gap-10 mb-20">
          <h1 className="text-white text-2xl sm:text-6xl font-black px-5">
            Build faster with Wedges. An open-source collection of UI components
            for React.
          </h1>
          <p className="text-[#B49FF5]  text-sm sm:text-xl ">
            Beautiful UI components for React, lovingly crafted with
            <br />
            the Wedges Design System, Radix UI, and Tailwind CSS.
          </p>
          <div className="flex justify-center">
            <button
              className="flex items-center gap-1 bg-white text-black hover:gap-2 transition-all px-6 py-2 rounded-full 
            hover:bg-amber-300"
            >
              Start Building With Wedges
              <IoMdArrowForward />
            </button>
          </div>
        </div>
        <WedgesMarque />
        <WedgesMarqueTwo />
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 my-20">
          <div className="flex justify-center items-center flex-col gap-1">
            <div className="flex gap-1 text-amber-300">
              {Array.from({ length: 5 }).map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>
            <p className="text-[#B49FF5]">“The setup was easy-peasy”</p>
          </div>
          <div className="flex justify-center items-center flex-col gap-1">
            <div className="flex gap-1 text-amber-300">
              {Array.from({ length: 5 }).map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>
            <p className="text-[#B49FF5]">“The setup was easy-peasy”</p>
          </div>
          <div className="flex justify-center items-center flex-col gap-1">
            <div className="flex gap-1 text-amber-300">
              {Array.from({ length: 5 }).map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>
            <p className="text-[#B49FF5]">“The setup was easy-peasy”</p>
          </div>
        </div>
      </section>
      <section className=" px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#5423E7] text-sm font-semibold mb-2 tracking-wider">
            All-in-one
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-137.5 sm:leading-15 font-sans">
            <h1>How much moola will you save with Lemon Squeezy?</h1>
          </div>
          <div className="sm:px-10 text-xl flex justify-center items-center">
            <p className="text-[#757590]">
              Sure, other platforms allow you to accept payments online but do
              you know the real hidden costs? As your merchant of record,.
              <span className="text-black">
                get all the solutions you need to sell your digital products
              </span>
              with a simple and easy-to-understand pricing model.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full px-6 py-16 sm:px-10 lg:px-16 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-0">
          {/* E/1 */}
          <div className="sm:p-8 flex flex-col hover:bg-neutral-100 rounded-xl">
            <span className="text-sm font-semibold tracking-wider text-rose-500">
              E/1
            </span>
            <h3 className="mt-4 text-3xl font-medium leading-snug text-neutral-900">
              Accept online
              <br /> payments
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-neutral-400">
              Don&apos;t worry about merchant accounts and billing logic.{" "}
              <span className="font-medium text-neutral-800">
                Choose per seat, usage-based and more
              </span>
              . Customize as little or as much as you like.
            </p>
          </div>

          {/* E/2 */}
          <div className="sm:p-8 flex flex-col hover:bg-neutral-100 rounded-xl">
            <span className="text-sm font-semibold tracking-wider text-rose-500">
              E/2
            </span>
            <h3 className="mt-4 text-3xl font-medium leading-snug text-neutral-900">
              Recurring billing + subscriptions
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-neutral-400">
              Charge customers on a weekly, monthly, or yearly basis.{" "}
              <span className="font-medium text-neutral-800">
                Manage upgrades, downgrades, and cancels
              </span>
              . Offer free trials, discounts, and more.
            </p>
          </div>

          {/* E/3 */}
          <div className="sm:p-8 flex flex-col hover:bg-neutral-100 rounded-xl">
            <span className="text-sm font-semibold tracking-wider text-rose-500">
              E/3
            </span>
            <h3 className="mt-4 text-3xl font-medium leading-snug text-neutral-900">
              Built-in email
              <br /> marketing tools
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-neutral-400">
              Build individualized,{" "}
              <span className="font-medium text-neutral-800">
                automated and smart conversations with your customers
              </span>{" "}
              by sending email broadcasts, all from the same app.
            </p>
          </div>

          {/* E/4 */}
          <div className="sm:p-8 flex flex-col hover:bg-neutral-100 rounded-xl">
            <span className="text-sm font-semibold tracking-wider text-rose-500">
              E/4
            </span>
            <h3 className="mt-4 text-3xl font-medium leading-snug text-neutral-900">
              Sell digital
              <br /> downloads
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-neutral-400">
              Anyone can provide download links, but what about security and
              abuse? Your{" "}
              <span className="font-medium text-neutral-800">
                download links are securely signed
              </span>
              , throttled, and more.
            </p>
          </div>

          {/* E/5 */}
          <div className="sm:p-8 flex flex-col hover:bg-neutral-100 rounded-xl">
            <span className="text-sm font-semibold tracking-wider text-rose-500">
              E/5
            </span>
            <h3 className="mt-4 text-3xl font-medium leading-snug text-neutral-900">
              No-code checkout
              <br /> forms
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-neutral-400">
              No matter what you use for your website, you can{" "}
              <span className="font-medium text-neutral-800">
                embed your checkout
              </span>{" "}
              or{" "}
              <span className="font-medium text-neutral-800">
                share your unique checkout links
              </span>{" "}
              and sell anywhere.
            </p>
          </div>

          {/* E/6 */}
          <div className="sm:p-8 flex flex-col hover:bg-neutral-100 rounded-xl">
            <span className="text-sm font-semibold tracking-wider text-rose-500">
              E/6
            </span>
            <h3 className="mt-4 text-3xl font-medium leading-snug text-neutral-900">
              Launch your ecommerce store
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-neutral-400">
              Build an ecommerce website in minutes{" "}
              <span className="font-medium text-neutral-800">
                without coding or design skills
              </span>
              . Customizable, SSL secured and mobile-optimized as standard.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#FFF9EB] relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h5 className="text-[#FFC233] font-bold">Design</h5>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Meticulously <br /> designed in Figma <br /> by professionals
          </h1>
          <p className="text-[#7B7B95] text-justify text-xl">
            Wedges has been designed by seasoned experts. The result is a
            beautiful collection of modern,
            <span className="text-black">
              pixel-perfect UI components for professional interfaces.
            </span>
          </p>
          <div>
            <button
              className="bg-white text-black flex gap-2 justify-center items-center
                           text-[18px] font-medium px-6 py-3 rounded-full
                        hover:bg-amber-300 transition-all duration-300 mx-auto lg:mx-0"
            >
              <FaArrowDown />
              Explore the API
              <FaArrowDown />
            </button>
          </div>
        </div>
        <div className=" overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-61.5">
            <Image
              src="/wedges/6581eac02b9be8fdaf64cb33_Wedges-React-Colors-1000-p-1600.jpg"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
      <section className="bg-[#EEFBF4] relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className=" overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-61.5">
            <Image
              src="/wedges/65807ca72a65ec56543d3f5f_Radix-Wedges-Lemon-Squeezy.jpg"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h5 className="text-[#2DCA73] font-bold">Accessible</h5>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Accessible <br /> components as <br /> standard
          </h1>
          <p className="text-[#7B7B95] text-justify text-xl">
            Wedges is built with Radix Primitives and is
            <span className="text-black">
              WAI-ARIA compliant out of the boxs.
            </span>
            , supporting screen readers, keyboard navigation, and other
            assistive technologies.
          </p>
        </div>
      </section>
      <section className="bg-[#EEFBF4] relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h5 className="text-[#0E7CB1] font-bold">Customizable</h5>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Apply custom <br />
            styling with
            <br /> Tailwind CSS
          </h1>
          <p className="text-[#7B7B95] text-justify text-xl">
            Wedges is built with Tailwind CSS and includes a custom plugin that
            allows you to
            <span className="text-black">
              create, switch, and customize themes quickly
            </span>
            and easily.
          </p>
        </div>
        <div className=" overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-61.5">
            <Image
              src="/wedges/65807d9e42e3779455043d04_Tailwind-CSS-Wedges-Lemon-Squeezy.jpg"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
      <section className="bg-black relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className=" overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-61.5">
            <Image
              src="/wedges/658082182c86889b791940f7_Wedges-Dark-Mode.jpg"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h5 className="text-[#2DCA73] font-bold">Accessible</h5>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            Dark mode made
            <br />
            super-simple
          </h1>
          <p className="text-[#7B7B95] text-justify text-xl">
            Switch between light and dark modes at the press of a button or
            automatically.
            <span className="text-white">
              Wedges comes packed with a dark theme
            </span>
            that can be used in your application using the "dark" class in your
            HTML. Easy-peasy.
          </p>
        </div>
      </section>
      <section className="px-5 sm:px-20 py-10">
        <div>
          <h5 className="uppercase text-[#E445CA] text-sm font-semibold mb-2 tracking-wider">
            Community
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-137.5 sm:leading-15 font-sans">
            <h1>
              You’re in <br />
              good company
            </h1>
          </div>
          <div className="sm:px-10 text-xl flex flex-col gap-2 justify-center items-center">
            <p className="text-[#757590]">
              Lemon Squeezy is the heartbeat for your business.
              <span className="text-black">
                Join thousands of successful startups
              </span>
              , software companies, and digital creators using our platform.
            </p>
            <p className="text-[#757590]">
              <span className="text-black">
                ‍Become part of a growing community
              </span>
              of innovative thinkers, makers, movers, and shakers.
            </p>
          </div>
        </div>
      </section>
      <section className=" py-16 sm:py-20">
        <div className="max-w-7xl mx-auto my-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  ">
            {/* Card 1 */}
            <div className="bg-[#FAFAFA] p-8 flex flex-col justify-between gap-6">
              <p className="text-[18px] leading-relaxed text-justify text-gray-800">
                "I've never come across a platform that has made it SO
                easy-peasy to start selling. Lemon Squeezy is full of beautiful
                surprises , and it's a genuine joy to use!"
              </p>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/home/reviews_profile/634ed4af16cd78d6e30622a3_avatar-rachel.jpeg"
                  alt="Rachel Shillcock"
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-[13px] font-semibold text-gray-900">
                    Rachel Shillcock
                  </span>
                  <span className="text-[11px] text-gray-500">
                    @MissRachilli
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className=" p-8 flex flex-col justify-between gap-6">
              <p className="text-[18px] leading-relaxed text-justify text-gray-800">
                "Lemon Squeezy has surpassed my expectations, and I've made the
                decision to move all my chips in on this platform for the long
                haul. The product is beautifully designed and a joy to use."
              </p>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/home/reviews_profile/634ed4af16cd78d6e30622a3_avatar-rachel.jpeg"
                  alt="Michael Riddering"
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-[13px] font-semibold text-gray-900">
                    Michael Riddering
                  </span>
                  <span className="text-[11px] text-gray-500">
                    Figma.Academy
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FAFAFA] p-6 flex flex-col justify-between gap-6">
              <p className="text-[18px] leading-relaxed text-justify text-gray-800">
                "I'm moving the Serverless Laravel course to Lemon Squeezy and
                will host my new course there too. They have completely solved
                the Google Analytics issue by offering to disable Google Pay for
                my checkout!"
              </p>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/home/reviews_profile/634ed4af16cd78d6e30622a3_avatar-rachel.jpeg"
                  alt="Jack Ellis"
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-[13px] font-semibold text-gray-900">
                    Jack Ellis
                  </span>
                  <span className="text-[11px] text-gray-500">
                    usefathom.com
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className=" p-6 flex flex-col justify-between gap-6">
              <p className="text-[18px] leading-relaxed text-justify text-gray-800">
                "Lemon Squeezy is exactly what I have been looking for. The
                license key management and recurring payments have streamlined
                my business, and I am looking forward to seeing the platform
                grow."
              </p>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/home/reviews_profile/634ed4af16cd78d6e30622a3_avatar-rachel.jpeg"
                  alt="UiPress"
                  width={50}
                  height={50}
                  className="object-contain rounded-full"
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-[13px] font-semibold text-gray-900">
                    UiPress
                  </span>
                  <span className="text-[11px] text-gray-500">uipress.co</span>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-[#FAFAFA] p-6 flex flex-col justify-between gap-6">
              <p className="text-[18px] leading-relaxed text-justify text-gray-800">
                "Lemon Squeezy had the perfect combination of features for
                selling my first software product . It's been so easy to set up,
                and customer support has been amazing."
              </p>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/home/reviews_profile/634ed4af16cd78d6e30622a3_avatar-rachel.jpeg"
                  alt="Ross Wintle"
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-[13px] font-semibold text-gray-900">
                    Ross Wintle
                  </span>
                  <span className="text-[11px] text-gray-500">
                    turbo-admin.com
                  </span>
                </div>
              </div>
            </div>

            {/* Card 6 */}
            <div className="p-6 flex flex-col justify-between gap-6">
              <p className="text-[18px] leading-relaxed text-justify text-gray-800">
                "I made my first $99/yr sale within the first hour of setup!
                Finally, an all-in-one solution for makers with multiple
                products, with the ability to sell with both subscription and
                one-off pricing. Incredible."
              </p>
              <div className="flex items-center gap-2.5">
                <Image
                  src="/home/reviews_profile/634ed4af16cd78d6e30622a3_avatar-rachel.jpeg"
                  alt="Rob Hope"
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-[13px] font-semibold text-gray-900">
                    Rob Hope
                  </span>
                  <span className="text-[11px] text-gray-500">
                    onepagelove.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#FEECFB] px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#E445CA] text-sm font-semibold mb-2 tracking-wider">
            All-in-one
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-137.5 sm:leading-15 font-sans">
            <h1>Whatever stage of your journey, we’re here to help</h1>
          </div>
          <div className="sm:px-10 text-xl flex flex-col gap-2 justify-center items-center">
            <p className="text-[#757590]">
              No matter the stage of your company, we stand behind our promise
              to provide
              <span className="text-black">exceptional customer support,</span>
              from initial setups to massive migrations and everything in
              between.
            </p>
            <p className="text-[#757590]">
              <span className="text-black">
                Invest in your business with peace of mind
              </span>
              that we're here for you whether you need technical help or
              business advice.
            </p>
          </div>
        </div>
      </section>
      <section className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div>
          <div className="relative h-62.5 w-full sm:h-full">
            <Image
              src="/home/647ddb363912d7cfbd6c9b8c_MoR-Ebook-Web-Preview-1x.jpg"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col gap-6 p-5 sm:p-20 justify-center bg-[#FEECFB]">
          <h5 className="text-[#DD1ABD] font-bold">S/1</h5>
          <h1 className="text-4xl font-bold">Creator Guide</h1>
          <p className="text-[#89859F]">
            Looking for some advice on how to sell and market your digital
            products? Download the creator’s guide to dive deep into getting
            your idea off the ground.
          </p>
          <div>
            <button
              className="bg-[white] text-black flex gap-2 justify-center items-center
                                 text-[15px] font-medium px-6 py-3 rounded-full
                               hover:gap-3 transition-all duration-300 mx-auto lg:mx-0"
            >
              <IoMdArrowForward className="rotate-90" />
              Download
              <IoMdArrowForward className="rotate-90" />
            </button>
          </div>
        </div>
      </section>
      <section className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div>
          <div className="relative h-62.5 w-full sm:h-full">
            <Image
              src="/home/635275dca4014276df173bdf_tshirt.jpg"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col gap-6 p-5 sm:p-20 justify-center bg-[#FEECFB]">
          <h5 className="text-[#DD1ABD] font-bold">S/1</h5>
          <h1 className="text-4xl font-bold">Creator Guide</h1>
          <p className="text-[#89859F]">
            Looking for some advice on how to sell and market your digital
            products? Download the creator’s guide to dive deep into getting
            your idea off the ground.
          </p>
          <div>
            <button
              className="bg-[white] text-black flex gap-2 justify-center items-center
                                 text-[15px] font-medium px-6 py-3 rounded-full
                               hover:gap-3 transition-all duration-300 mx-auto lg:mx-0"
            >
              <IoMdArrowForward className="rotate-90" />
              Download
              <IoMdArrowForward className="rotate-90" />
            </button>
          </div>
        </div>
      </section>
      <section className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div>
          <div className="relative h-62.5 w-full sm:h-full">
            <Image
              src="/home/634d82c4b95df71fc0016077_support-1.jpg"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col gap-6 p-5 sm:p-20 justify-center bg-[#FEECFB]">
          <h5 className="text-[#DD1ABD] font-bold">S/1</h5>
          <h1 className="text-4xl font-bold">Need help?</h1>
          <p className="text-[#89859F]">
            If you’re looking to get in touch with support, talk to the
            founders, or just say hello, we’re all ears.
          </p>
          <ul className="flex gap-5 flex-col">
            <li className="flex gap-2 items-center hover:text-[#E755CF] font-semibold group">
              Help center{" "}
              <IoMdArrowForward className="group-hover:ml-2 transform duration-300" />
            </li>
            <li className="flex gap-2 items-center hover:text-[#E755CF] font-semibold group">
              Documentation{" "}
              <IoMdArrowForward className="group-hover:ml-2 transform duration-300" />
            </li>
            <li className="flex gap-2 items-center hover:text-[#E755CF] font-semibold group">
              API documentation{" "}
              <IoMdArrowForward className="group-hover:ml-2 transform duration-300" />
            </li>
            <li className="flex gap-2 items-center hover:text-[#E755CF] font-semibold group">
              Product roadmap{" "}
              <IoMdArrowForward className="group-hover:ml-2 transform duration-300" />
            </li>
            <li className="flex gap-2 items-center hover:text-[#E755CF] font-semibold group">
              Changelog{" "}
              <IoMdArrowForward className="group-hover:ml-2 transform duration-300" />
            </li>
          </ul>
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
