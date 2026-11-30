"use client";

import { useState } from "react";
import { Minus, Plus, Star, Headphones } from "lucide-react";
import { BsCart4 } from "react-icons/bs";

const THUMBS = [0, 1, 2, 3];

function PlaceholderImage({ className = "" }) {
  return (
    <div
      className={`flex items-center justify-center bg-[#f2efe8] ${className}`}
    >
      <Headphones className="w-1/3 h-1/3 text-neutral-400" strokeWidth={1.25} />
    </div>
  );
}

export default function ProductDescription() {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [quantity, setQuantity] = useState(1);

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Left: Images */}
      <div>
        <PlaceholderImage className="w-full aspect-square rounded-xl" />

        <div className="flex gap-3 mt-4">
          {THUMBS.map((i) => (
            <button
              key={i}
              onClick={() => setSelectedThumb(i)}
              className={`w-16 h-16 rounded-lg border overflow-hidden ${
                selectedThumb === i
                  ? "border-neutral-800"
                  : "border-neutral-200"
              }`}
            >
              <PlaceholderImage className="w-full h-full" />
            </button>
          ))}
        </div>
      </div>

      {/* Right: Details */}
      <div>
        <h1 className="text-3xl mt-1 leading-tight">
          Aalto Two Wireless Headphones
        </h1>

        <div className="flex items-center gap-2 mt-2">
          <div className="flex text-amber-600">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4"
                fill={i < 4 ? "currentColor" : "none"}
                strokeWidth={1.5}
              />
            ))}
          </div>
          <a href="#reviews" className="text-sm text-blue-700 underline">
            4.6 · 128 reviews
          </a>
        </div>

        <div className="flex items-baseline gap-2 mt-4">
          <span className="text-neutral-400 line-through text-lg">$379</span>
          <span className="text-2xl font-semibold text-neutral-900">$329</span>
        </div>

        <p className="text-neutral-600 mt-4 leading-relaxed">
          Adaptive noise cancelling, forged-aluminum hinges, and 40 hours on a
          charge. Tuned by ear, not by spec sheet.
        </p>

        {/* Colour */}
        <div className="mt-6">
          <p className="text-sm text-neutral-500 mb-2">Colour</p>
          <div className="flex gap-3"></div>
        </div>

        {/* Quantity + Add to bag */}
        <div className="mt-6">
          <p className="text-sm text-neutral-500 mb-2">Quantity</p>
          <div className="flex gap-4 flex-wrap">
            <div className="flex items-center border border-neutral-300 rounded-md">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-neutral-600"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 text-neutral-600"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button className="flex items-center px-20 gap-1 bg-[#FFC232] hover:border rounded-md font-medium transition-colors">
              Add to Cart
              <BsCart4 className="text-xl mb-1" />
            </button>
          </div>

          <p className="text-sm text-[#5B4FF5] mt-3">
            In stock — ships in 2–3 days.
          </p>
        </div>

        <hr className="my-6 border-neutral-200" />

        {/* Specs */}
        <div>
          <h4 className="font-bold">Description</h4>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
            laudantium architecto debitis voluptate officia id ex cum
            dignissimos harum, pariatur distinctio quam, in labore nobis
            corporis suscipit vitae atque reiciendis!Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Sequi laudantium architecto debitis
            voluptate officia id ex cum dignissimos harum, pariatur distinctio
            quam, in labore nobis corporis suscipit vitae atque reiciendis!
          </p>
        </div>
      </div>
    </section>
  );
}
