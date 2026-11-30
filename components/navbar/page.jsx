"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
// import supabase from "@/config/supabaseClient";
import { useRouter } from "next/navigation";

function LemonLogo() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0"
    >
      <path
        d="M12 2c1.5 1.5 2 3 2 4.5S13 9 12 9s-2-1-2-2.5S10.5 3.5 12 2z"
        fill="#FACC15"
      />
      <path
        d="M12 9c3.5 0 6.5 2.8 6.5 6.5S15.5 22 12 22s-6.5-2.8-6.5-6.5S8.5 9 12 9z"
        fill="#FDE047"
      />
      <circle cx="17" cy="6.5" r="2.2" fill="#FB923C" />
      <circle cx="7" cy="6.5" r="1.8" fill="#FDBA74" />
    </svg>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [platformOpen, setPlatformOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const platformCloseTimer = useRef(null);
  const resourcesCloseTimer = useRef(null);

  const openPlatform = () => {
    clearTimeout(platformCloseTimer.current);
    clearTimeout(resourcesCloseTimer.current);
    setResourcesOpen(false);
    setPlatformOpen(true);
  };
  const closePlatform = () => {
    platformCloseTimer.current = setTimeout(() => setPlatformOpen(false), 150);
  };
  const openResources = () => {
    clearTimeout(resourcesCloseTimer.current);
    clearTimeout(platformCloseTimer.current);
    setPlatformOpen(false);
    setResourcesOpen(true);
  };
  const closeResources = () => {
    resourcesCloseTimer.current = setTimeout(
      () => setResourcesOpen(false),
      150,
    );
  };

  const [session, setSession] = useState(null);

  useEffect(() => {
    // 1. Get current session when page loads
    // supabase.auth.getSession().then(({ data: { session } }) => {
    //   setSession(session); // Gives object (truthy) OR null (falsy)
    // });

    // // 2. Automatically update whenever user logs in or logs out
    // const {
    //   data: { subscription },
    // } = supabase.auth.onAuthStateChange((_event, session) => {
    //   setSession(session);
    // });

    // return () => subscription.unsubscribe();
  }, []);
  return (
    <header className="relative w-full bg-[#5b4ff5] font-sans">
      {/* Top bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0">
          <LemonLogo />
          <span className="flex flex-col leading-none">
            <span className="text-[17px] font-bold text-white">
              lemon squeezy
            </span>
            <span className="text-[10px] text-indigo-200">
              a <span className="font-semibold">stripe</span> company
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {/* Platform dropdown */}
          <div onMouseEnter={openPlatform} onMouseLeave={closePlatform}>
            <button
              onClick={() =>
                platformOpen ? setPlatformOpen(false) : openPlatform()
              }
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                platformOpen ? "text-white" : "text-indigo-200 hover:text-white"
              }`}
              aria-expanded={platformOpen}
            >
              Platform
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${platformOpen ? "rotate-180" : ""}`}
              />
            </button>

            <div
              className={`absolute inset-x-0 top-full z-40 max-h-[calc(100vh-73px)] w-full overflow-y-auto bg-[#4b3df0] shadow-2xl transition-opacity duration-300 ease-out ${
                platformOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="mx-auto grid max-w-7xl grid-cols-3 gap-8 px-8 py-10">
                {/* Ecommerce column */}
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Ecommerce
                  </p>
                  <div className="space-y-1">
                    <Link
                      href="/subscription"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Subscriptions
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Maximize your revenue with subscriptions
                      </span>
                    </Link>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Payments
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Payments and billing made easy-peasy
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Online Stores
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Your own online storefront in minutes
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Digital Products
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Sell digital products any way you want
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Checkout Overlays
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Add a native checkout flow anywhere
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Hosted Checkouts
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Increase conversions with hosted checkouts
                      </span>
                    </a>
                  </div>
                </div>

                {/* Features column */}
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Features
                  </p>
                  <div className="space-y-1">
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Affiliates
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Empower your superfans with affiliate tools
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="flex items-center text-[15px] font-semibold text-white">
                        Usage-based Billing
                        <span className="ml-2 inline-flex items-center rounded-full bg-orange-200/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-900">
                          new
                        </span>
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Track usage and bill based on consumption
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="flex items-center text-[15px] font-semibold text-white">
                        Customer Portal
                        <span className="ml-2 inline-flex items-center rounded-full bg-orange-200/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-900">
                          new
                        </span>
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        A self-service customer portal for your store
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Discount Codes
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Coupons & discounts for a feel-good checkout
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Lead Magnets
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Distribute free products that build interest
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Pay What You Want
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Let customers choose the price they pay
                      </span>
                    </a>
                  </div>
                </div>

                {/* Reporting column */}
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Reporting
                  </p>
                  <div className="space-y-1">
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Merchant of Record
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Global sales tax & compliance handled for you
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Fraud Prevention
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Your always-on shield from financial fraud
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Customer Management
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Build enduring customer partnerships
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Resources dropdown */}
          <div onMouseEnter={openResources} onMouseLeave={closeResources}>
            <button
              onClick={() =>
                resourcesOpen ? setResourcesOpen(false) : openResources()
              }
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                resourcesOpen
                  ? "text-white"
                  : "text-indigo-200 hover:text-white"
              }`}
              aria-expanded={resourcesOpen}
            >
              Resources
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${resourcesOpen ? "rotate-180" : ""}`}
              />
            </button>

            <div
              className={`absolute inset-x-0 top-full z-40 max-h-[calc(100vh-73px)] w-full overflow-y-auto bg-[#4b3df0] shadow-2xl transition-opacity duration-300 ease-out ${
                resourcesOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="mx-auto grid max-w-7xl grid-cols-3 gap-8 px-8 py-10">
                {/* Helpful Links column */}
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Helpful Links
                  </p>
                  <div className="space-y-1">
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Help Center
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Need help or have a question?
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Help Docs
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Detailed help docs and knowledge base
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Developer Docs
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Browse our extensive developer docs
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Suggest a Feature
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Vote on new ideas or suggest your own
                      </span>
                    </a>
                  </div>
                </div>

                {/* Case Studies column */}
                <div className="border-l border-white/10 pl-8">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Case Studies
                    </p>
                    <a
                      href="#"
                      className="hidden items-center gap-1 text-xs font-medium text-indigo-200 hover:text-white sm:flex"
                    >
                      All studies
                      <ArrowRight size={12} />
                    </a>
                  </div>
                  <a href="#" className="group block">
                    <div className="mb-3 aspect-video w-full overflow-hidden rounded-lg bg-indigo-800">
                      <img
                        src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400&auto=format&fit=crop"
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-sm font-semibold leading-snug text-white group-hover:underline">
                      Canvas Supply achieved a 94% revenue boost with Lemon
                      Squeezy
                    </p>
                  </a>
                </div>

                {/* Blog column */}
                <div className="border-l border-white/10 pl-8">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Blog
                    </p>
                    <a
                      href="#"
                      className="hidden items-center gap-1 text-xs font-medium text-indigo-200 hover:text-white sm:flex"
                    >
                      All articles
                      <ArrowRight size={12} />
                    </a>
                  </div>
                  <a href="#" className="group block">
                    <div className="mb-3 aspect-video w-full overflow-hidden rounded-lg bg-indigo-800">
                      <img
                        src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=400&auto=format&fit=crop"
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-sm font-semibold leading-snug text-white group-hover:underline">
                      2026 Update: Lemon Squeezy + Stripe Managed Payments
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/pricing"
            className="text-sm font-medium text-indigo-200 transition-colors hover:text-white"
          >
            Pricing
          </Link>
          <Link
            href="/wedges"
            className="text-sm font-medium text-indigo-200 transition-colors hover:text-white"
          >
            Wedges
          </Link>
          <Link
            href="/help"
            className="text-sm font-medium text-indigo-200 transition-colors hover:text-white"
          >
            Help
          </Link>
        </nav>

        {/* Desktop right actions */}
        <div className="hidden items-center gap-6 lg:flex">
          {session ? (
            <Link href="/dashboard">
              <button className="flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#4b3df0] shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98]">
               profile
                <ArrowRight size={15} />
              </button>
            </Link>
          ) : (
            <Link
              href="/login"
              className="text-sm font-medium text-indigo-200 transition-colors hover:text-white"
            >
              Sign in
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="#"
            className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#4b3df0] shadow-sm sm:flex"
          >
            Get started
            <ArrowRight size={14} />
          </a>
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? "max-h-[85vh] overflow-y-auto" : "max-h-0"
        }`}
      >
        <div className="mx-4 mb-4 rounded-2xl bg-[#4b3df0] px-5 shadow-xl">
          {/* Mobile Platform accordion */}
          <div className="border-b border-white/10">
            <button
              onClick={() => setMobilePlatformOpen((v) => !v)}
              className="flex w-full items-center justify-between py-4 text-left text-base font-medium text-white"
              aria-expanded={mobilePlatformOpen}
            >
              Platform
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${mobilePlatformOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                mobilePlatformOpen
                  ? "grid-rows-[1fr] pb-4 opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden space-y-5">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Ecommerce
                  </p>
                  <div className="space-y-1">
                    <Link
                      href="/subscription"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Subscriptions
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Maximize your revenue with subscriptions
                      </span>
                    </Link>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Payments
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Payments and billing made easy-peasy
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Online Stores
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Your own online storefront in minutes
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Digital Products
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Sell digital products any way you want
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Checkout Overlays
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Add a native checkout flow anywhere
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Hosted Checkouts
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Increase conversions with hosted checkouts
                      </span>
                    </a>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Features
                  </p>
                  <div className="space-y-1">
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Affiliates
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Empower your superfans with affiliate tools
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="flex items-center text-[15px] font-semibold text-white">
                        Usage-based Billing
                        <span className="ml-2 inline-flex items-center rounded-full bg-orange-200/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-900">
                          new
                        </span>
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Track usage and bill based on consumption
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="flex items-center text-[15px] font-semibold text-white">
                        Customer Portal
                        <span className="ml-2 inline-flex items-center rounded-full bg-orange-200/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-900">
                          new
                        </span>
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        A self-service customer portal for your store
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Discount Codes
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Coupons & discounts for a feel-good checkout
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Lead Magnets
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Distribute free products that build interest
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Pay What You Want
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Let customers choose the price they pay
                      </span>
                    </a>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Reporting
                  </p>
                  <div className="space-y-1">
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Merchant of Record
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Global sales tax & compliance handled for you
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Fraud Prevention
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Your always-on shield from financial fraud
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Customer Management
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Build enduring customer partnerships
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Resources accordion */}
          <div className="border-b border-white/10">
            <button
              onClick={() => setMobileResourcesOpen((v) => !v)}
              className="flex w-full items-center justify-between py-4 text-left text-base font-medium text-white"
              aria-expanded={mobileResourcesOpen}
            >
              Resources
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${mobileResourcesOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                mobileResourcesOpen
                  ? "grid-rows-[1fr] pb-4 opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden space-y-5">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Helpful Links
                  </p>
                  <div className="space-y-1">
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Help Center
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Need help or have a question?
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Help Docs
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Detailed help docs and knowledge base
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Developer Docs
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Browse our extensive developer docs
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 -mx-3 hover:bg-white/10"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        Suggest a Feature
                      </span>
                      <span className="mt-0.5 block text-sm text-indigo-200">
                        Vote on new ideas or suggest your own
                      </span>
                    </a>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Case Studies
                  </p>
                  <a href="#" className="block">
                    <div className="mb-2 aspect-video w-full overflow-hidden rounded-lg bg-indigo-800">
                      <img
                        src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400&auto=format&fit=crop"
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-sm font-semibold leading-snug text-white">
                      Canvas Supply achieved a 94% revenue boost with Lemon
                      Squeezy
                    </p>
                  </a>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    Blog
                  </p>
                  <a href="#" className="block">
                    <div className="mb-2 aspect-video w-full overflow-hidden rounded-lg bg-indigo-800">
                      <img
                        src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=400&auto=format&fit=crop"
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-sm font-semibold leading-snug text-white">
                      2026 Update: Lemon Squeezy + Stripe Managed Payments
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#"
            className="block py-4 text-base font-medium text-white border-b border-white/10"
          >
            Pricing
          </a>
          <Link
            href="wedges"
            className="block py-4 text-base font-medium text-white border-b border-white/10"
          >
            Wedges
          </Link>
          <Link
            href="/help"
            className="block py-4 text-base font-medium text-white border-b border-white/10"
          >
            Help
          </Link>
          <a href="#" className="block py-4 text-base font-medium text-white">
            Sign in
          </a>
        </div>
      </div>
    </header>
  );
}
