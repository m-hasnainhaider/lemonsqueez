"use client";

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

export default function QuestionAnswer() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="w-full bg-pink-50 px-6 py-16 sm:px-10">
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
                      isOpen ? "font-medium text-fuchsia-600" : "text-gray-900"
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
    </div>
  );
}