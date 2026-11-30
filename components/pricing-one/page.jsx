"use client";
import { useState, useMemo } from "react";
import { IoMdArrowDown } from "react-icons/io";
export default function PricingOne() {
  const [subscribers, setSubscribers] = useState(200000);
  const [annual, setAnnual] = useState(false);

  const monthlyPrice = useMemo(() => {
    if (subscribers <= 500) return 0;
    return Math.round((subscribers - 500) / 200 / 10) * 10;
  }, [subscribers]);

  const displayPrice = annual ? monthlyPrice * 10 : monthlyPrice;
  const sliderPercent = (subscribers / 500000) * 100;
  const [unhider, setunhider] = useState(null);
  return (
    <>
      <section className="w-full">
        <style>{`
        .pricing-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 2px;
          border-radius: 9999px;
          outline: none;
        }
        .pricing-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          height: 26px;
          width: 26px;
          border-radius: 9999px;
          background: #ffffff;
          box-shadow: 0 0 0 8px rgba(236, 72, 153, 0.15), 0 2px 6px rgba(0, 0, 0, 0.12);
          cursor: pointer;
          margin-top: 0px;
        }
        .pricing-slider::-moz-range-thumb {
          height: 26px;
          width: 26px;
          border: none;
          border-radius: 9999px;
          background: #ffffff;
          box-shadow: 0 0 0 8px rgba(236, 72, 153, 0.15), 0 2px 6px rgba(0, 0, 0, 0.12);
          cursor: pointer;
        }
        .pricing-slider::-moz-range-track {
          background: transparent;
          height: 2px;
        }
      `}</style>
        <div className="flex w-full flex-col md:flex-row">
          {/* Ecommerce panel */}
          <div className="flex flex-1 flex-col bg-emerald-50 px-8 pt-12 lg:px-30">
            <p className="text-center text-xs font-semibold tracking-wide text-emerald-600">
              ECOMMERCE
            </p>

            <h2 className="mt-4 text-center text-4xl font-semibold text-gray-900 sm:text-5xl">
              5% + 50¢<span className="align-super text-lg">*</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xs text-center text-sm leading-relaxed text-gray-500">
              There are no monthly charges for ecommerce features, and we only
              take a small cut of each sale so that you keep the majority of
              what you earn.
            </p>

            <div className="mt-10 border-t border-gray-200">
              <div className="flex items-center gap-3 border-b border-gray-200 py-4">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500">
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3 w-3 text-white"
                    fill="none"
                  >
                    <path
                      d="M2.5 6.5L4.5 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm text-gray-700">
                  Instantly accept payments globally
                </span>
              </div>

              <div className="flex items-center gap-3 border-b border-gray-200 py-4">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500">
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3 w-3 text-white"
                    fill="none"
                  >
                    <path
                      d="M2.5 6.5L4.5 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm text-gray-700">
                  Fully automated sales tax compliance
                </span>
              </div>

              <div className="flex items-center gap-3 border-b border-gray-200 py-4">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500">
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3 w-3 text-white"
                    fill="none"
                  >
                    <path
                      d="M2.5 6.5L4.5 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm text-gray-700">
                  A.I. fraud protection with payment risk intelligence
                </span>
              </div>

              <div className="flex items-center gap-3 border-b border-gray-200 py-4">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500">
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3 w-3 text-white"
                    fill="none"
                  >
                    <path
                      d="M2.5 6.5L4.5 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm text-gray-700">
                  Access to existing features + future releases each year
                </span>
              </div>

              <div className="flex items-center gap-3 border-b border-gray-200 py-4">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500">
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3 w-3 text-white"
                    fill="none"
                  >
                    <path
                      d="M2.5 6.5L4.5 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm text-gray-700">
                  * per transaction.{" "}
                  <a href="#" className="underline">
                    Contact us
                  </a>{" "}
                  for volume-based pricing
                </span>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-gray-400">
              * Some payments may be subject to additional{" "}
              <a href="#" className="underline">
                fees
              </a>
            </p>

            <div className="flex-1" />

            <button
              href="#"
              className="mt-10 rounded-md flex items-center justify-center text-[18px] gap-3
             bg-emerald-100 py-5 text-center text-sm font-medium text-black hover:bg-emerald-200"
              onClick={() => {
                setunhider((pre) => (pre === 0 ? null : 0));
              }}
            >
              View ecommerce features
              <IoMdArrowDown />
            </button>
          </div>

          {/* Email marketing panel */}
          <div className="flex flex-1 flex-col bg-pink-100 px-8 pt-12 lg:px-30">
            <p className="text-center text-xs font-semibold tracking-wide text-pink-600">
              EMAIL MARKETING
            </p>

            <h2 className="mt-4 text-center text-4xl font-semibold text-gray-900 sm:text-5xl">
              ${displayPrice.toLocaleString()}/{annual ? "y" : "m"}
            </h2>

            <p className="mx-auto mt-4 max-w-xs text-center text-sm leading-relaxed text-gray-500">
              Monthly or annual charges for email marketing features are based
              on the total number of subscribers you have and are free for up to
              500 subscribers.
            </p>

            <div className="mt-16 flex flex-col items-center">
              <p className="text-sm">
                <span className="font-semibold text-pink-600">
                  {subscribers.toLocaleString()}
                </span>{" "}
                <span className="text-gray-600">subscribers</span>
              </p>

              <input
                type="range"
                min={0}
                max={500000}
                step={1000}
                value={subscribers}
                onChange={(e) => setSubscribers(Number(e.target.value))}
                className="pricing-slider mt-4 w-full cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #ec4899 0%, #ec4899 ${sliderPercent}%, #111827 ${sliderPercent}%, #111827 100%)`,
                }}
              />
            </div>

            <div className="mt-10 flex items-center justify-center gap-3">
              <span className="text-sm text-gray-700">Annual discount</span>
              <button
                type="button"
                role="switch"
                aria-checked={annual}
                onClick={() => setAnnual((prev) => !prev)}
                className={`relative h-6 w-11 flex-shrink-0 rounded-full transition-colors duration-200 ${
                  annual ? "bg-pink-500" : "bg-pink-200"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
                    annual ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div className="flex-1" />

            <button
              href="#"
              className="mt-10  rounded-sm flex justify-center gap-2 items-center
             bg-pink-200 py-5 text-center text-[18px]  font-medium text-black hover:bg-pink-300"
              onClick={() => {
                setunhider((pre) => (pre === 1 ? null : 1));
              }}
            >
              View email marketing features
              <IoMdArrowDown />
            </button>
          </div>
        </div>
      </section>
      {unhider === 0 && (
        <div>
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
        </div>
      )}

      {unhider === 1 && (
        <div>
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
        </div>
      )}
    </>
  );
}
