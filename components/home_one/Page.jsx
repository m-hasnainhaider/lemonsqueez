"use client";
import { useState } from "react";
import { IoMdArrowForward } from "react-icons/io";

const FEATURES = [
  {
    id: "tax",
    title: "Global tax compliance",
    description:
      "We calculate, collect, and remit sales tax, VAT, and GST in every region automatically, so you never have to think about tax again.",
    image: "/home_component_one/63517e0f41c8774735e19922_currency.jpg",
  },
  {
    id: "saas",
    title: "Borderless SaaS payments",
    description:
      "Accept payments from customers in 135+ countries with localized checkout experiences that feel native, wherever they are.",
    image: "/home_component_one/635222981a0367dbd98b4366_saas-payments.jpg",
  },
  {
    id: "instant",
    title: "Instant payment methods",
    description:
      "Cards, wallets, and bank transfers settle instantly, giving your customers the checkout experience they already expect.",
    image:
      "/home_component_one/6352320691d5ecf6482839b6_tax-compliance-p-1080.jpg",
  },
  {
    id: "currency",
    title: "Local currency support",
    description:
      "Display prices and charge customers in their own currency, with conversion rates that update automatically every day.",
    image: "/home_component_one/63523bf948917ea553cfe753_payment-recovery.jpg",
  },
  {
    id: "fraud",
    title: "A.I. fraud prevention",
    description:
      "Using real-time AI to detect anomalous patterns across signups, logins, refunds, and other actions, we protect you from malicious attacks.",
    image: "/home_component_one/6352a0427534f98392db40bc_fraud.jpg",
  },
  {
    id: "recovery",
    title: "Failed payment recovery",
    description:
      "We offer a powerful dunning management system to combat involuntary churn from subscriptions, card retries, and customer emails.",
    image:
      "/home_component_one/646ccc775bd381a5a35c1a74_Instant Payment Methods 2023.jpg",
  },
];

function FeatureImage({ feature }) {
  return (
    <div
      key={feature.id}
      className="animate-featureFade overflow-hidden ring-1 ring-slate-100"
    >
      <img
        src={feature.image}
        alt={feature.title}
        className="h-auto w-full object-cover"
      />
    </div>
  );
}

export default function HomeComponentOne() {
  const [active, setActive] = useState(4);
  const activeFeature = FEATURES[active];

  return (
    <div className="w-full bg-white px-0">
      <style>{`
        @keyframes featureFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-featureFade { animation: featureFade 0.35s ease-out; }
        @keyframes descOpen {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 200px; }
        }
        .animate-descOpen { animation: descOpen 0.3s ease-out; overflow: hidden; }
      `}</style>

      <div>
        <div className=" grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <div className="flex justify-center sm:pl-7">
            <div className="max-w-[600px] w-full">
              {/* Left column: selectable list */}
              <ul className="divide-y divide-slate-100">
                {FEATURES.map((feature, i) => {
                  const isActive = i === active;
                  return (
                    <li key={feature.id}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-expanded={isActive}
                        className={`w-full rounded-lg px-3 py-5 text-left transition-colors group ${
                          isActive ? "bg-indigo-50/70" : "hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-baseline gap-3">
                            <span className="text-sm tabular-nums text-indigo-700">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="font-semibold transition-colors text-2xl group-hover:text-indigo-700">
                              {feature.title}
                            </span>
                          </div>
                          
                          <i
                            className={`text-indigo-700 text-xl transition-all duration-200 ${
                              isActive
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                            }`}
                          >
                            <IoMdArrowForward />
                          </i>
                        </div>

                        {isActive && (
                          <div className="sm:pl-8">
                            <span className="animate-descOpen mt-2 block text-[20px] leading-relaxed text-slate-500">
                              {feature.description}
                            </span>

                            {/* Mobile-only: image lives inside the item */}
                            <span className="mt-4 block md:hidden">
                              <FeatureImage feature={activeFeature} />
                            </span>
                          </div>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right column: sticky image panel */}
          <div className="hidden md:block">
            <div className="sticky top-10">
              <FeatureImage feature={activeFeature} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}