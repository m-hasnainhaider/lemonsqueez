import Image from "next/image";
import { IoMdArrowForward } from "react-icons/io";
import HomeComponentOne from "@/components/home_one/Page";

export default function Home() {
  return (
    <>
      {/* hero section */}
      <section className="bg-[#5523E7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-16 pb-10 sm:pt-24 sm:pb-16">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-6">
            {/* Left: text content */}
            <div className="w-full lg:w-1/2 flex flex-col items-start gap-6 text-center lg:text-left">
              <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mx-auto lg:mx-0">
                Payments, tax
                <br /> &amp; subscriptions
                <br /> for software
                <br /> companies
              </h1>

              <p className="text-[#A78EF3] text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Selling digital downloads, subscriptions, and software licenses
                has never been easier, faster, or more secure.
              </p>

              <button
                className="bg-white text-black flex gap-2 justify-center items-center
                     text-sm font-medium px-6 py-3 rounded-full
                     hover:bg-[#FFC233] hover:gap-3 transition-all duration-300 mx-auto lg:mx-0"
              >
                Get started
                <IoMdArrowForward />
              </button>
            </div>

            {/* Right: product mockup image */}
            <div className="w-full lg:w-1/2  h-125 overflow-hidden">
              <img
                src="/home/63526aed1b59e32ca934b8ec_orders-p-500.jpg"
                alt="Lemon Squeezy dashboard preview"
                width={800}
                height={600}
                full
                className="w-52xl h-125"
              />
            </div>
          </div>

          {/* Trust logos row */}
          <div className="mt-16 sm:mt-20 flex justify-between flex-col sm:flex-row sm:items-center">
            <h4 className="font-bold text-sm uppercase text-[#A78EF3] tracking-wide text-center sm:text-left shrink-0">
              Trusted by thousands of
              <br className="hidden sm:inline" /> companies globally
            </h4>

            <div className="flex flex-wrap justify-center  items-center gap-x-9 gap-y-3">
              <Image
                src="/home/634d9038ef9487485a37ca3e_th.png"
                alt="TypeHeist logo"
                width={100}
                height={30}
                className="h-20 w-auto opacity-90"
              />
              <Image
                src="/home/634d9074eca598605c3c3b22_landify.png"
                alt="Landify logo"
                width={100}
                height={30}
                className="h-20 w-auto opacity-90"
              />
              <Image
                src="/home/634d90d41137ca1b8e992a90_uipress.png"
                alt="Academy logo"
                width={100}
                height={30}
                className="h-20 w-auto opacity-90"
              />
              <Image
                src="/home/634d90b097320c7e0f45c0ef_fa.png"
                alt="FA logo"
                width={100}
                height={100}
                className="h-20 w-auto opacity-90"
              />
              <Image
                src="/home/634d911213981b4b9d12a32b_iconic.png"
                alt="Iconic logo"
                width={100}
                height={30}
                className="h-20 w-auto opacity-90"
              />
            </div>
          </div>
        </div>
      </section>
      {/* paragraph div */}
      <div>
        <div className="max-w-5xl mx-auto my-20">
          <h4 className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#a78ef3] mb-4">
            Why Lemon Squeezy?
          </h4>
          <p className="text-xl sm:text-[27px] text-justify text-gray-900 tracking-[3px] leading-[1.3] ">
            Lemon Squeezy is the all-in-one platform for running your SaaS
            business. Payments, subscriptions, global tax compliance, fraud
            prevention, multi-currency support, failed payment recovery, PayPal
            integration and more. We make running your software business easy
            peasy.
          </p>
        </div>
      </div>
      {/* list and image div */}
      <HomeComponentOne />
      {/* this is the list pink */}
      <div className="bg-[#F7F7F8] px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#D50B3E] text-sm font-semibold mb-2 tracking-wider">
            ecommerce
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-137.5 sm:leading-15 font-sans">
            <h1>Create the perfect buying experience for your customers</h1>
          </div>
          <div className="sm:px-10 text-xl flex justify-center items-center">
            <p className="text-[#757590]">
              Launch your secure ecommerce website and start selling software,
              subscriptions and digital downloads anywhere in minutes.
              <span className="text-black">Utilize no-code checkout</span> links
              without worrying about design, mobile optimization, or payment
              integrations. It really is easy-peasy.
            </p>
          </div>
        </div>
      </div>
      {/* this is another both image div pink*/}
      <div className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-screen">
        <div className="relative w-full h-full">
          <Image
            src="/home/grid_div/641d7f07fbc3a60e05ae2e0c_Group 3-p-500.jpg"
            alt="Feature image overview"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative w-full h-full">
          <Image
            src="/home/grid_div/641d7f06fbc3a649c5ae2e0b_Group 4-p-500.jpg"
            alt="Feature image background"
            fill
            className="object-cover"
          />
        </div>
      </div>
      {/* squares pink */}
      <section className="w-full bg-neutral-100 px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-4xl gap-5 grid-cols-1  sm:grid-cols-2 lg:grid-cols-3">
          {/* E/1 */}
          <div className="p-4 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-rose-500">
              E/1
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Accept online payments
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Don&apos;t worry about merchant accounts and billing logic.{" "}
              <span className="font-medium text-neutral-800">
                Choose per seat, usage-based and more
              </span>
              . Customize as little or as much as you like.
            </p>
          </div>

          {/* E/2 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-rose-500">
              E/2
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Recurring billing + subscriptions
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Charge customers on a weekly, monthly, or yearly basis.{" "}
              <span className="font-medium text-neutral-800">
                Manage upgrades, downgrades, and cancels
              </span>
              . Offer free trials, discounts, and more.
            </p>
          </div>

          {/* E/2 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-rose-500">
              E/2
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Recurring billing + subscriptions
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Charge customers on a weekly, monthly, or yearly basis.{" "}
              <span className="font-medium text-neutral-800">
                Manage upgrades, downgrades, and cancels
              </span>
              . Offer free trials, discounts, and more.
            </p>
          </div>

          {/* E/4 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-rose-500">
              E/4
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Sell digital
              <br /> downloads
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Anyone can provide download links, but what about security and
              abuse? Your{" "}
              <span className="font-medium text-neutral-800">
                download links are securely signed
              </span>
              , throttled, and more.
            </p>
          </div>

          {/* E/5 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-rose-500">
              E/5
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              No-code checkout
              <br /> forms
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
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
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-rose-500">
              E/6
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Launch your ecommerce store
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Build an ecommerce website in minutes{" "}
              <span className="font-medium text-neutral-800">
                without coding or design skills
              </span>
              . Customizable, SSL secured and mobile-optimized as standard.
            </p>
          </div>
        </div>
      </section>
      {/* this is the list blue */}
      <div className="bg-[#FFFFFF] px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#1F85B7] text-sm font-semibold mb-2 tracking-wider">
            ecommerce
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-120.5 sm:leading-15 font-sans">
            <h1>Grow your business with integrated marketing tools</h1>
          </div>
          <div className="sm:px-10 text-xl flex justify-center items-center">
            <p className="text-[#757590]">
              Launch your secure ecommerce website and start selling software,
              subscriptions and digital downloads anywhere in minutes.
              <span className="text-black">
                {" "}
                powerful, easy-to-use marketing tools.t{" "}
              </span>{" "}
              links without worrying about design, mobile optimization, or
              payment integrations. It really is easy-peasy.
            </p>
          </div>
        </div>
      </div>
      {/* this is another both image div blue*/}
      <div className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-screen">
        <div className="relative w-full h-full">
          <Image
            src="/home/grid_div/641d7d9d76e9e7eb5999c617_Group 2-p-1600.jpg"
            alt="Feature image overview"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative w-full h-full">
          <Image
            src="/home/grid_div/641d7d9c4309485b0a1cb96c_Group 1-p-1600.jpg"
            alt="Feature image background"
            fill
            className="object-cover"
          />
        </div>
      </div>
      {/* squares blue */}
      <section className="w-full bg-neutral-100 px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-4xl gap-5 grid-cols-1  sm:grid-cols-2 lg:grid-cols-3">
          {/* E/1 */}
          <div className="p-4 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#01ACFE]">
              E/1
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Accept online payments
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Don&apos;t worry about merchant accounts and billing logic.{" "}
              <span className="font-medium text-neutral-800">
                Choose per seat, usage-based and more
              </span>
              . Customize as little or as much as you like.
            </p>
          </div>

          {/* E/2 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#01ACFE]">
              E/2
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Recurring billing + subscriptions
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Charge customers on a weekly, monthly, or yearly basis.{" "}
              <span className="font-medium text-neutral-800">
                Manage upgrades, downgrades, and cancels
              </span>
              . Offer free trials, discounts, and more.
            </p>
          </div>

          {/* E/2 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#01ACFE]">
              E/2
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Recurring billing + subscriptions
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Charge customers on a weekly, monthly, or yearly basis.{" "}
              <span className="font-medium text-neutral-800">
                Manage upgrades, downgrades, and cancels
              </span>
              . Offer free trials, discounts, and more.
            </p>
          </div>

          {/* E/4 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#01ACFE]">
              E/4
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Sell digital
              <br /> downloads
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Anyone can provide download links, but what about security and
              abuse? Your{" "}
              <span className="font-medium text-neutral-800">
                download links are securely signed
              </span>
              , throttled, and more.
            </p>
          </div>

          {/* E/5 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#01ACFE]">
              E/5
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              No-code checkout
              <br /> forms
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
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
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#01ACFE]">
              E/6
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Launch your ecommerce store
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Build an ecommerce website in minutes{" "}
              <span className="font-medium text-neutral-800">
                without coding or design skills
              </span>
              . Customizable, SSL secured and mobile-optimized as standard.
            </p>
          </div>
        </div>
      </section>

      {/* this is the list green */}
      <div className="bg-[#FFFFFF] px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#2DCA73] text-sm font-semibold mb-2 tracking-wider">
            ecommerce
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-120.5 sm:leading-15 font-sans">
            <h1>Grow your business with integrated marketing tools</h1>
          </div>
          <div className="sm:px-10 text-xl flex justify-center items-center">
            <p className="text-[#757590]">
              Launch your secure ecommerce website and start selling software,
              subscriptions and digital downloads anywhere in minutes.
              <span className="text-black">
                {" "}
                powerful, easy-to-use marketing tools.t{" "}
              </span>{" "}
              links without worrying about design, mobile optimization, or
              payment integrations. It really is easy-peasy.
            </p>
          </div>
        </div>
      </div>
      {/* this is another both image div green*/}
      <div className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-screen">
        <div className="relative w-full h-full">
          <Image
            src="/home/grid_div/641dab182821334f8f794f80_Group 5-p-500.jpg"
            alt="Feature image overview"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative w-full h-full">
          <Image
            src="/home/grid_div/641dab1676e03860aef92be8_Group 6-p-500.jpg"
            alt="Feature image background"
            fill
            className="object-cover"
          />
        </div>
      </div>
      {/* squares green */}
      <section className="w-full bg-neutral-100 px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-4xl gap-5 grid-cols-1  sm:grid-cols-2 lg:grid-cols-3">
          {/* E/1 */}
          <div className="p-4 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#2DCA73]">
              E/1
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Accept online payments
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Don&apos;t worry about merchant accounts and billing logic.{" "}
              <span className="font-medium text-neutral-800">
                Choose per seat, usage-based and more
              </span>
              . Customize as little or as much as you like.
            </p>
          </div>

          {/* E/2 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#2DCA73]">
              E/2
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Recurring billing + subscriptions
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Charge customers on a weekly, monthly, or yearly basis.{" "}
              <span className="font-medium text-neutral-800">
                Manage upgrades, downgrades, and cancels
              </span>
              . Offer free trials, discounts, and more.
            </p>
          </div>

          {/* E/2 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#2DCA73]">
              E/2
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Recurring billing + subscriptions
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Charge customers on a weekly, monthly, or yearly basis.{" "}
              <span className="font-medium text-neutral-800">
                Manage upgrades, downgrades, and cancels
              </span>
              . Offer free trials, discounts, and more.
            </p>
          </div>

          {/* E/4 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#2DCA73]">
              E/4
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Sell digital
              <br /> downloads
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Anyone can provide download links, but what about security and
              abuse? Your{" "}
              <span className="font-medium text-neutral-800">
                download links are securely signed
              </span>
              , throttled, and more.
            </p>
          </div>

          {/* E/5 */}
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#2DCA73]">
              E/5
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              No-code checkout
              <br /> forms
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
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
          <div className="p-2 hover:bg-white rounded-xl">
            <span className="text-xs font-semibold tracking-wider text-[#2DCA73]">
              E/6
            </span>
            <h3 className="mt-3 text-2xl font-medium leading-snug text-neutral-900">
              Launch your ecommerce store
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Build an ecommerce website in minutes{" "}
              <span className="font-medium text-neutral-800">
                without coding or design skills
              </span>
              . Customizable, SSL secured and mobile-optimized as standard.
            </p>
          </div>
        </div>
      </section>
      {/* purple  */}
      <div className="bg-[#000000] px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#CF75FF] text-sm font-semibold mb-2 tracking-wider">
            ecommerce
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-120.5 sm:leading-15 font-sans text-white">
            <h1>Grow your business with integrated marketing tools</h1>
          </div>
          <div className="sm:px-10 text-xl flex justify-center items-center">
            <p className="text-[#757590] text-justify">
              Launch your secure ecommerce website and start selling software,
              subscriptions and digital downloads anywhere in minutes.
              <span className="text-white">
                {" "}
                powerful, easy-to-use marketing tools.t{" "}
              </span>{" "}
              links without worrying about design, mobile optimization, or
              payment integrations. It really is easy-peasy.
            </p>
          </div>
        </div>
      </div>
      {/* this is another purple div one*/}
      <div className="relative grid grid-cols-1 md:grid-cols-2 w-full min-h-[80vh]">
        <div className="bg-[#CF75FF] pt-5 md:px-20 md:pt-10 flex items-center justify-center">
          <div className="relative w-full h-75 md:h-full min-h-62.5">
            <Image
              src="/home/grid_div/634d84e3dfb6e78c2fea9e0d_webhooks-p-800.png"
              alt="Feature image overview"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 p-8 sm:p-20 justify-center">
          <h5 className="text-[#CF75FF] font-bold">D/1</h5>
          <h1 className="text-3xl sm:text-4xl text-left md:text-justify font-bold">
            Powerful,flexible <br className="hidden sm:block" /> API+ Webhooks
          </h1>
          <p className="text-[#7B7B95] text-left md:text-justify">
            A <span className="text-black">full REST API </span>that has
            predictable URLs and valid responses, uses standard codes,
            authentication, and verbs. Plus
            <span className="text-black">
              {" "}
              webhooks for asynchronous events.
            </span>{" "}
            Voilà.
          </p>
          <div>
            <button
              className="bg-[#CF75FF] text-white flex gap-2 justify-center items-center
                   text-[18px] font-medium px-6 py-3 rounded-full
                   hover:gap-3 transition-all duration-300 mx-auto md:mx-0"
            >
              Explore the API
              <IoMdArrowForward />
            </button>
          </div>
        </div>
      </div>
      {/* this is another purple div one*/}
      <div className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="flex flex-col gap-6 p-10 sm:p-20 justify-center">
          <h5 className="text-[#CF75FF] font-bold">D/1</h5>
          <h1 className="text-4xl font-bold">
            Powerful, flexible API + <br /> Webhooks Documentation <br /> so
            good you’ll cry
          </h1>
          <p className="text-[#7B7B95] text-justify">
            We invest our time into fully abstracting our API so your team can
            focus on building a cohesive system. Integrate with Lemon Squeezy in
            minutes, not months.
          </p>
          <div>
            <button
              className="bg-[#CF75FF] text-white flex gap-2 justify-center items-center
                     text-[18px] font-medium px-6 py-3 rounded-full
                   hover:gap-3 transition-all duration-300 mx-auto lg:mx-0"
            >
              Explore the API
              <IoMdArrowForward />
            </button>
          </div>
        </div>
        <div className="bg-[#CF75FF] pl-5 pt-5 sm:pl-25 sm:pt-25 overflow-hidden">
          <div className="relative w-full h-75 md:h-full min-h-62.5">
            <Image
              src="/home/grid_div/634d84e3dfb6e78c2fea9e0d_webhooks-p-800.png"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
      {/* good company paragraph */}
      <div className=" px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#EC450F] text-sm font-semibold mb-2 tracking-wider">
            Community
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-120.5 sm:leading-15 font-sans ">
            <h1>You’re in good company</h1>
          </div>
          <div className="sm:px-10 text-xl flex justify-center items-center">
            <p className="text-[#757590] text-justify">
              Lemon Squeezy is the heartbeat for your business. Join thousands
              of successful startups, software companies, and digital creators
              using our platform.
              <span className="text-black">
                {" "}
                Become part of a growing community{" "}
              </span>{" "}
              of innovative thinkers, makers, movers, and shakers — you're in
              good company here.
            </p>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="bg-[#FAFAFA] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto my-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  ">
            {/* Card 1 */}
            <div className=" p-8 flex flex-col justify-between gap-6">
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
            <div className=" bg-white p-8 flex flex-col justify-between gap-6">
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
            <div className=" p-6 flex flex-col justify-between gap-6">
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
            <div className=" bg-white p-6 flex flex-col justify-between gap-6">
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
            <div className=" p-6 flex flex-col justify-between gap-6">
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
            <div className=" bg-white p-6 flex flex-col justify-between gap-6">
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
      {/* Orange divs */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="flex flex-col gap-6 p-5 sm:p-20 justify-center">
          <h5 className="text-[#FF571F] font-bold">C/1</h5>
          <h1 className="text-4xl font-bold">
            How Iconic uses Lemon Squeezy to power software licensing +
            subscriptions
          </h1>
          <div>
            <button
              className="bg-[#FF571F] text-white flex gap-2 justify-center items-center
                     text-[15px] font-medium px-6 py-3 rounded-full
                   hover:gap-3 transition-all duration-300 mx-auto lg:mx-0"
            >
              Read The Case Study
              <IoMdArrowForward />
            </button>
          </div>
        </div>
        <div className="bg-[#FFCDBD] pl-5 pt-5 sm:pl-25 sm:pt-25 overflow-hidden">
          <div className="relative w-[300px] h-[300px] sm:w-full sm:h-full">
            <Image
              src="/home/grid_div/634d84e3dfb6e78c2fea9e0d_webhooks-p-800.png"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
      {/* orange 2nd */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 w-full h-full min-h-[80vh]">
        <div className="bg-[#FF7D52] pr-10 pt-10 sm:pr-25 sm:pt-25">
          <div className="relative w-[300px] h-[300px] sm:w-full sm:h-full">
            <Image
              src="/home/grid_div/634d84e3dfb6e78c2fea9e0d_webhooks-p-800.png"
              alt="Feature image overview"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col gap-6 p-5 sm:p-20 justify-center">
          <h5 className="text-[#FF571F] font-bold">C/2</h5>
          <h1 className="text-4xl font-bold">
            How Figma Academy used Lemon Squeezy to earn $300k with a Figma
            course
          </h1>
          <div>
            <button
              className="bg-[#FF571F] text-white flex gap-2 justify-center items-center
                     text-[15px] font-medium px-6 py-3 rounded-full
                   hover:gap-3 transition-all duration-300 mx-auto lg:mx-0"
            >
              Read The Case Study
              <IoMdArrowForward />
            </button>
          </div>
        </div>
      </div>
      {/*  */}
      <section className="bg-[#FEECFB] px-5 sm:px-20 py-40">
        <div>
          <h5 className="uppercase text-[#DD1ABD] text-sm font-semibold mb-2 tracking-wider">
            Support
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className=" text-3xl sm:text-5xl  max-w-120.5 sm:leading-15 font-sans">
            <h1>Whatever stage of your journey, we’re here to help</h1>
          </div>
          <div className="sm:px-10 text-xl flex flex-col justify-center items-center">
            <p className="text-[#757590]">
              No matter the stage of your company, we stand behind our promise
              to provide
              <span className="text-black">
                {" "}
                exceptional customer support{" "}
              </span>{" "}
              from initial setups to massive migrations and everything in
              between.
            </p>
            <p className="text-[#757590]">
              <span className="text-black">
                {" "}
                Invest in your business with peace of mind{" "}
              </span>{" "}
              that we're here for you whether you need technical help or
              business advice.
            </p>
          </div>
        </div>
      </section>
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
      {/*  */}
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
      {/*  */}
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
