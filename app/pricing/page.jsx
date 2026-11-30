import { FaStar } from "react-icons/fa";
import { IoMdArrowForward } from "react-icons/io";
import PricingOne from "@/components/pricing-one/page";
import CardReview from "@/components/card_review/page";
import Pricetwo from "@/components/price_two/page";
import QuestionAnswer from "@/components/question&answer/page";
import Image from "next/image";
export default function Pricing() {
  return (
    <>
      <section className="bg-[#5B4FF5] pt-20">
        <div className=" text-center max-w-5xl mx-auto flex flex-col gap-10 ">
          <h1 className="text-white text-2xl sm:text-6xl font-black px-5">
            Whether you’re just starting out or selling like hotcakes, we’ve got
            your back
          </h1>
          <p className="text-[#B49FF5]  text-sm sm:text-xl ">
            Simple pricing with no hidden fees.
            <br />
            It’s free to start — no trial, no contract, no risk.
          </p>
          <div className="flex justify-center">
            <button
              className="flex items-center gap-1 bg-white text-black hover:gap-2 transition-all px-6 py-2 rounded-full 
            hover:bg-amber-300"
            >
              Get Started
              <IoMdArrowForward />
            </button>
          </div>
        </div>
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

      <PricingOne />

      <section className="bg-[#5B4FF5] text-white px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#F5B83E] text-sm font-semibold mb-2 tracking-wider">
            OUR MOdel
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-0">
          <div className=" text-3xl sm:text-5xl  max-w-137.5 sm:leading-15 font-sans">
            <h1>We’re all in this together — we win when you win</h1>
          </div>
          <div className="sm:px-10 text-sm sm:text-xl flex justify-center items-center">
            <p>
              At the core of Lemon Squeezy,
              <span className="text-[#B49FF5]">
                our mission is to help people earn a living online.
              </span>{" "}
              That means providing the best all-in-one platform for selling and
              marketing your digital products. Whether you're a small startup or
              an enormous enterprise, get all the features and benefits for
              exactly $0/mo.
            </p>
          </div>
        </div>
      </section>
      <CardReview />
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
      <Pricetwo />
      <div className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full ">
        <div className="flex flex-col gap-6 p-5 sm:p-20 justify-center">
          <h5 className="text-[#FF571F] font-bold uppercase">custom pricing</h5>
          <h1 className="text-4xl font-bold">
            Large payments volume or unique business model?
          </h1>
          <p className="text-[#757590] text-lg">
            Build a custom package unique to your business — from
            <span className="text-black">
              volume discounts, priority support, and white-glove migration
              service
            </span>
            — our team is standing by to help. Reach out to discover how Lemon
            Squeezy can provide less headache and more revenue.
          </p>
          <div>
            <button
              className=" text-black flex gap-2 justify-center items-center
                           text-[15px] font-medium px-6 py-3 rounded-full
                         hover:gap-3 hover:border-2 border-silver transition-all duration-300 mx-auto lg:mx-0"
            >
              Read The Case Study
              <IoMdArrowForward />
            </button>
          </div>
        </div>
        <div className="bg-[#FFCDBD]  overflow-hidden">
          <div className="relative w-[300px] h-[400px] sm:w-full sm:h-full">
            <Image
              src="/pricing/6352651445a3159aca14d7db_custom.jpg"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
      <section className="bg-[#FDF2F8] px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#DB0BB9] text-sm font-semibold mb-2 tracking-wider">
            All-in-one
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-137.5 sm:leading-15 font-sans">
            <h1>There are no stupid questions — ask away, we’re all ears</h1>
          </div>
          <div className="sm:px-10 text-xl flex justify-center items-center">
            <p className="text-[#757590]">
              We get it. Committing to a new payment platform can be a tough
              decision. Below are some of the most popular questions when
              deciding whether or not Lemon Squeezy is suitable for you.
            </p>
          </div>
        </div>
      </section>
      <QuestionAnswer />

      {/*  */}
      <section className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div>
          <div className="relative h-62.5 w-full sm:h-full">
            <Image
              src="/home/63527be0d581062375ca2ea2_guide.jpg"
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
      {/*  */}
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
      {/*  */}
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
