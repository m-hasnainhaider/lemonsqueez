import Image from "next/image";
import { IoMdArrowForward } from "react-icons/io";
import Link from "next/link";
export default function Subscriptions() {
  return (
    <>
      {/* hero section */}
      <section className="bg-[#5523E7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-16 pb-10 sm:pt-24 sm:pb-16">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-6">
            {/* Left: text content */}
            <div className="w-full lg:w-1/2 flex flex-col items-start gap-6 text-center lg:text-left">
              <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mx-auto lg:mx-0">
                Maximize your revenue with powerful subscription billing plans
              </h1>

              <p className="text-[#A78EF3] text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                With Lemon Squeezy you can offer subscription billing plans that
                meet your customers where they are. Generate and grow your
                customers revenue across the entire customer journey.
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
        <div className=" mx-auto px-5 sm:px-22 mt-20">
          <h4 className="block text-[15px] font-bold uppercase tracking-[0.2em] text-[#D8214F] mb-4">
            SUBSCRIPTIONS
          </h4>
          <p className="text-xl sm:text-[27px] text-justify text-gray-900 tracking-[3px] leading-[1.3] ">
            Never worry about subscription management again. Let the world’s
            most intuitive payments platform handle it all for you. Payments,
            compliance, fraud, tax, and more
          </p>
        </div>
      </div>

      {/* squares pink */}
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
      {/* both side image section */}
      <div className="relative grid grid-cols-2 w-full sm:min-h-screen">
        {/* Column 1 */}
        <div className="w-full h-[50vh] md:h-full">
          <img
            src="/subscription/649c92f5572a30d9944fc906_Subscriptions-Lemon-Squeezy-Payment-Graphic.jpg"
            alt="Feature image overview"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Column 2 */}
        <div className="flex justify-center items-center bg-[#F97CE4]">
          <div className="  relative w-full h-auto md:h-full overflow-visible md:overflow-hidden ">
            <img
              src="/subscription/64dd27006b249b3d6aca307f_Subscriptions-Lemon-Squeezy-Mockup-p-1080.jpg"
              alt="Feature image background"
              // Mobile: Shows 100% of the image (w-full h-auto)
              // Desktop (md): Reverts back to full cover/overflow behavior
              className="w-full h-auto md:max-w-none md:w-auto md:h-auto md:min-w-full md:min-h-full"
            />
          </div>
        </div>
      </div>
      {/* paragraph div */}
      <div>
        <div className=" mx-auto px-5 sm:px-22 mt-20">
          <h4 className="block text-[15px] font-bold uppercase tracking-[0.2em] text-[#D8214F] mb-4">
            SUBSCRIPTIONS
          </h4>
          <p className="text-xl sm:text-[27px] text-justify text-gray-900 tracking-[3px] leading-[1.3] ">
            Never worry about subscription management again. Let the world’s
            most intuitive payments platform handle it all for you. Payments,
            compliance, fraud, tax, and more
          </p>
        </div>
      </div>
      {/*  */}
      <section className="grid grid-cols-1 sm:grid-cols-2 ">
        <div className="relative">
          <Image
            src="/subscription/64dbb70ae1bc1e6a8edbce45_Subscription-Details-Lemon-Squeezy.jpg"
            alt="lemonsqueez"
            full
            width={1440}
            height={1832}
            className="h-full w-full"
          />
        </div>
        <div className="bg-[#FFF9EB] p-5 sm:pl-30 pr-10 flex flex-col justify-center gap-5 ">
          <h1 className="text-[#C28800]">Maximize LTV</h1>
          <h3 className="text-3xl sm:text-5xl font-mono">
            Control your
            <br /> subscriptions
          </h3>
          <p className="text-[#7C7C94] sm:text-[19px] text-justify">
            Payment infrastructure{" "}
            <span className="text-black">
              {" "}
              will never stand in the way of maximum LTV
            </span>
            — make use of discounted trial periods, API and usage-based-metered
            billing, subscription pausing and restarting, and flexible
            subscription logic.
          </p>
          <div className="flex justify-center items-center text-[19px] gap-5">
            <div className="bg-[#FFF3D6] w-2 h-full my-1 rounded-2xl">
              <div className="h-1/2 bg-[#FFCE5C] w-full rounded-2xl"></div>
            </div>
            <p className="text-[#7C7CA7] text-[16px] text-justify">
              Upgrade? Downgrade? Add seats, Add credits? Our platform makes it
              easy-peasy to manage subscriptions.
            </p>
          </div>
        </div>
        <div className="bg-white p-5 sm:pl-20 pr-10 flex flex-col justify-center gap-5 ">
          <h1 className="text-[#3C9764]">Renewals</h1>
          <h3 className="text-3xl sm:text-5xl font-mono">
            Optimize your
            <br /> renewals to recover
            <br />
            lost revenue
          </h3>
          <p className="text-[#7C7C94] sm:text-[19px] text-justify">
            renewal time is easy-peasy for everyone involved when{" "}
            <span className="text-black">
              {" "}
              email marketing and global payments work together.
            </span>
            Lemon Squeezy's renewal reminders help you recover lost revenue from
            abandoned carts.
          </p>
          <div className="flex justify-center items-center text-[19px] gap-5">
            <div className="bg-[#DFF8EA] w-2 h-full my-1 rounded-2xl">
              <div className="h-1/2 bg-[#56D990] w-full rounded-2xl"></div>
            </div>
            <p className="text-[#7C7CA7] text-[16px] text-justify">
              From abandoned cart emails, to proactive credit card checks, we
              put optimized renewals on autopilot for you. Eliminate preventable
              churn like magic.
            </p>
          </div>
        </div>
        <div className="relative">
          <Image
            src="/subscription/6491262270f9ce2ea83d7b89_Optimize-Lost-Revenue-Lemon-Squeezy.jpg"
            full
            alt='lemonsqueez'
            width={1440}
            height={1832}
            className="h-full w-full"
          />
        </div>
      </section>
      {/*  */}
      <section className="my-10 grid grid-cols-1 sm:grid-cols-2 px-5 gap-30 sm:px-20">
        <div className="flex flex-col gap-4 p-5">
          <h1 className="text-[#D50B3E]">S/7</h1>
          <h3 className="text-semibold text-4xl">
            Create your customers' perfect buying experience
          </h3>
          <p className="text-[#847C94] text-justify leading-8">
            Launch your secure ecommerce website and
            <span className="text-black">
              {" "}
              start selling software, subscriptions and digital downloads
              anywhere in minutes
            </span>
            Utilize no-code checkout links without worrying about design, mobile
            optimization, or payment integrations. It really is easy-peasy.
          </p>
        </div>
        <div className="flex flex-col gap-4 p-5">
          <h1 className="text-[#D50B3E]">S/7</h1>
          <h3 className="text-semibold text-4xl">
            Create your customers' perfect buying experience
          </h3>
          <p className="text-[#847C94] text-justify leading-8">
            Launch your secure ecommerce website and
            <span className="text-black">
              {" "}
              start selling software, subscriptions and digital downloads
              anywhere in minutes
            </span>
            Utilize no-code checkout links without worrying about design, mobile
            optimization, or payment integrations. It really is easy-peasy.
          </p>
        </div>
      </section>
      {/*  */}
      <section className="grid grid-cols-1 sm:grid-cols-2 ">
        <div className="relative">
          <Image
            src="/subscription/65cf7c7c3bf95f4da4b1afb8_PayPal-Subscriptions-03.jpg"
            full
            alt='lemonsqueez'
            width={1440}
            height={1832}
            className="h-full w-full"
          />
        </div>
        <div className="bg-[#F4F1FD] p-5 sm:pl-30 pr-10 flex flex-col justify-center gap-5 ">
          <h1 className="text-[#4316CA] font-semibold uppercase text-[15px]">
            Paypal Subscriptions
          </h1>
          <h3 className="text-3xl sm:text-5xl font-mono">
            Control your
            <br /> subscriptions
          </h3>
          <p className="text-[#7C7C94] sm:text-[19px] text-justify">
            PayPal is one of the most trusted and widely used payment gateways
            globally.{" "}
            <span className="text-black">
              {" "}
              Lemon Squeezy merchants can harness its power for managing
              subscriptions
            </span>
            alongside our other payment methods.
          </p>
          <div className="flex justify-center items-center text-[19px] gap-5">
            <div className="bg-[#E2DAFB] w-2 h-full my-1 rounded-2xl">
              <div className="h-1/2 bg-[#7047EB] w-full rounded-2xl"></div>
            </div>
            <p className="text-[#7C7CA7] text-[16px] text-justify">
              Add the option of recurring subscriptions via PayPal without any
              complicated setup or installation. Learn more about our
              <Link href="#">
                <span className="text-black underline">
                  {" "}
                  PayPal subscriptions{" "}
                </span>
              </Link>
              feature.
            </p>
          </div>
        </div>
        <div className="bg-[#FFF2EE] p-5 sm:pl-20 pr-10 flex flex-col justify-center gap-5 ">
          <h1 className="text-[#FE7D53] font-bold">Sell in any way</h1>
          <h3 className="text-3xl sm:text-5xl font-mono">
            Flexible pricing +
            <br /> billing options
          </h3>
          <p className="text-[#7C7C94] sm:text-[19px] text-justify">
            Customize your pricing structure with yearly or monthly
            subscriptions, one-time charges, discounts and Kick off free trials
            as easily as you manage 1,000-person metered enterprise plans.{" "}
            <span className="text-black">
              {" "}
              Retain full control over your product pricing and decide how often
              to charge customers
            </span>
            for your product.
          </p>
          <div className="flex justify-center items-center text-[19px] gap-5">
            <div className="bg-[#FFE8E1] w-2 h-full my-1 rounded-2xl">
              <div className="h-1/2 bg-[#FE7D53] w-full rounded-2xl"></div>
            </div>
            <p className="text-[#7C7CA7] text-[16px] text-justify">
              Sell any digital product, any way you want. From SaaS
              subscriptions, software licenses, online courses, design assets,
              themes, templates, video content, fonts and more.
            </p>
          </div>
        </div>
        <div className="relative">
          <Image
            src="/subscription/64950edb82c7a6edf338473f_Flexible-Pricing-Options-Lemon-Squeezy-p-800.jpg"
            full
            alt='lemonsqueez'
            width={1440}
            height={1832}
            className="h-full w-full"
          />
        </div>
      </section>
      {/*  */}
      <section className="grid grid-cols-1 sm:grid-cols-2 ">
        <div className="p-25">
          <span className="text-[#D71A4A] text-[15px] font-bold">
            Do it all
          </span>
          <h1 className="text-5xl font-semibold">
            Win over CEOs, CTOs, compliance, VCs, and customers with reliability
            and flexibility.
          </h1>
        </div>
        <div className="p-25 bg-white sm:pl-30 pr-10 flex flex-col justify-center gap-5 ">
          <p className="text-[#7C7C94] sm:text-[19px] text-justify">
            Ensure that scaling your payments infrastructure and global tax
            compliance{" "}
            <span className="text-black"> doesn't become a blocker.</span>
          </p>
          <p className="text-[#7C7C94] sm:text-[19px] text-justify">
            Spend more time focusing on your pricing strategy, up-sell and
            cross-sell tactics, or your go-to-market innovation and{" "}
            <span className="text-black">
              {" "}
              zero time worrying about global tax compliance
            </span>
            and scaling up payment systems.
          </p>
          <p className="text-[#7C7C94] sm:text-[19px] text-justify">
            Add reliability and flexibility to your subscriptions that CEOs,
            CTOs, compliance officers and VCs will love just as much as your
            customers do.
          </p>
          <p className="text-[#7C7C94] sm:text-[19px] text-justify">
            If you can dream it and ship it, you can scale it with Lemon
            Squeezy’s subscription payments platform.
          </p>
          <div className="flex justify-center items-center text-[19px] gap-5">
            <div className="bg-[#FEF0F4] w-2 h-full my-1 rounded-2xl">
              <div className="h-1/2 bg-[#F53D6B] w-full rounded-2xl"></div>
            </div>
            <p className="text-[#7C7CA7] text-[16px] text-justify">
              Turn “We’ll have to have an engineering sync about this” into
              “Yes, absolutely!” with the simple flip of a switch.
            </p>
          </div>
        </div>
      </section>
      {/*  */}
      <section className="grid grid-cols-1 sm:grid-cols-2 ">
        <div className="bg-[#5423E7] p-5 px-20 flex flex-col justify-center gap-5 ">
          <h1 className="text-[#FFC233] uppercase  font-bold">
            Personalization
          </h1>
          <h3 className="text-3xl sm:text-5xl font-mono text-white">
            Deliver personalized communication flows that feel just like magic.
          </h3>
          <p className="text-[#B09AF4] sm:text-[19px] text-justify">
            Experience the power of{" "}
            <span className="text-white">
              {" "}
              subscription data that works seamlessly with email marketing
            </span>
            within the same powerful and easy platform. Customers don’t just
            want individualized communications — they expect it.
          </p>
          <div className="flex justify-center items-center text-[19px] gap-5">
            <div className="bg-[#B09AF4] w-2 h-full my-1 rounded-2xl">
              <div className="h-1/2 bg-[#FFC233] w-full rounded-2xl"></div>
            </div>
            <p className="text-[#B09AF4] text-[16px] text-justify">
              Rewrite the playbook on spray-and-pray mass email communications —
              speak{" "}
              <span className="text-white">directly to your power users</span>
              differently than your free trial users.
            </p>
          </div>
        </div>
        <div>
          <div className="relative overflow-visible ">
            <Image
              src="/subscription/64913519ce1ed295b0cf72a8_Personalized-Communication-Lemon-Squeezy-p-1600.png"
              full
              alt='lemonsqueez'
              width={1440}
              height={1832}
              className="h-full w-full"
            />
          </div>
        </div>
      </section>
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
          <div className="relative w-75 h-75 sm:w-full sm:h-full">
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
          <div className="relative w-75 h-75 sm:w-full sm:h-full">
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
