import Link from "next/link";
import { IoMdArrowRoundForward } from "react-icons/io";
export default function Footer() {
  return (
    <footer className="w-full bg-[#5423E7] px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Link columns */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-5 lg:gap-x-8">
          {/* Resources */}
          {/* Logo */}
          <div className="mb-10">
            <svg
              width="28"
              height="34"
              viewBox="0 0 28 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Logo"
            >
              <path
                d="M14 0C14 6 10 9 4 9C10 9 14 12 14 18C14 12 18 9 24 9C18 9 14 6 14 0Z"
                fill="#FFC53D"
              />
              <path
                d="M6 18C6 22 3.5 24 0 24C3.5 24 6 26 6 30C6 26 8.5 24 12 24C8.5 24 6 22 6 18Z"
                fill="#FFC53D"
              />
              <circle cx="20" cy="26" r="6" fill="#FFC53D" />
            </svg>
          </div>
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">Resources</h3>
            <ul className="space-y-4">
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Help center
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Help docs
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center "
                >
                  Developer docs
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Guide to MoR
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Creators' Guide
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">Features</h3>
            <ul className="space-y-4">
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Affiliates
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  PayPal Subscriptions
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0" />
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Usage-based Billing
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Customer Portal
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Discount Codes
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Lead Magnets
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center "
                >
                  PWYW Pricing
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">Platform</h3>
            <ul className="space-y-4">
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Merchant of Record
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Subscriptions
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Payments
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Online Storefront
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Digital Products
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Checkout Overlays
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Hosted Checkouts
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Fraud Prevention
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Customer Management
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-4">
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  About
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Pricing
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Case Studies
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Wall of Love
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Blog
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  Brand Assets
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
              <li className="group">
                <Link
                  href="#"
                  className="text-sm text-white/70 transition-colors hover:text-white flex items-center"
                >
                  @lemonsqueezy
                  <IoMdArrowRoundForward  className="opacity-0 -translate-x-2 transition-all duration-100 ease-in-out group-hover:opacity-100 group-hover:translate-x-0"/>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-white/10 pt-6 flex justify-center">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/60">
            <span>©2026 Sold through Link, LLC f/k/Link Lemon Squeezy LLC</span>
            <span aria-hidden="true">•</span>
            <Link href="#" className="hover:text-white">
              Privacy
            </Link>
            <span aria-hidden="true">•</span>
            <Link href="#" className="hover:text-white">
              Terms
            </Link>
            <span aria-hidden="true">•</span>
            <Link href="#" className="hover:text-white">
              DPA
            </Link>
            <span aria-hidden="true">•</span>
            <span>
              Link <span className="font-bold">stripe</span> company
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
