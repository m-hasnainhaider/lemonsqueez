"use client";
import Link from "next/link";
import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import supabase from "@/config/supabaseClient";

function ProductCard({ product }) {
  return (
    <Link
      href={`/product/${product.product_id || product.id}`}
      className="group flex h-[150px] w-[150px] shrink-0 items-center justify-center overflow-hidden rounded-md bg-white sm:h-[170px] sm:w-[170px] md:h-[190px] md:w-[190px]"
    >
      <div className="h-[85%] w-[85%] transition-transform duration-200 group-hover:scale-[1.03]">
        <Image
          src={product.photo || "/products/71gy6A0MdZL._AC_SY200_.jpg"}
          className="w-full h-full object-cover"
          width={100}
          height={100}
          alt="Product thumbnail"
          unoptimized // Required for external Supabase storage URLs
        />
      </div>
    </Link>
  );
}

export default function Products() {
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Supabase data on component mount
  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data, error } = await supabase.from("product_img").select("*");
        if (error) {
          console.error("Error fetching products:", error);
        } else {
          setProducts(data || []);
        }
      } catch (err) {
        console.error("Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return;

    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, products]);

  const scrollByCards = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8 * direction;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <>
      <section className="w-full rounded-md border border-gray-200 bg-gray-50 p-4 sm:p-5">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-base font-semibold text-gray-900 sm:text-lg">
            Related to items you&apos;ve viewed
          </h2>
        </div>

        <div className="relative">
          {canScrollLeft && (
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollByCards(-1)}
              className="absolute left-0 top-1/2 z-10 flex h-full w-10 -translate-y-1/2 items-center justify-center bg-gradient-to-r from-gray-50 via-gray-50/90 to-transparent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white shadow hover:bg-gray-100">
                <ChevronLeft className="h-5 w-5 text-gray-700" />
              </span>
            </button>
          )}

          <div
            ref={scrollerRef}
            className="flex gap-3 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
          >
            {loading ? (
              <p className="text-sm text-gray-500">Loading products...</p>
            ) : products.length > 0 ? (
              products.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))
            ) : (
              <p className="text-sm text-gray-500">No products found.</p>
            )}
          </div>

          {canScrollRight && (
            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollByCards(1)}
              className="absolute right-0 top-1/2 z-10 flex h-full w-10 -translate-y-1/2 items-center justify-center bg-gradient-to-l from-gray-50 via-gray-50/90 to-transparent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white shadow hover:bg-gray-100">
                <ChevronRight className="h-5 w-5 text-gray-700" />
              </span>
            </button>
          )}
        </div>
      </section>
    </>
  );
}