import { FaCheck } from "react-icons/fa";
import { PiFlowerLotusFill } from "react-icons/pi";

export default function Pricetwo() {
  return (
    <div className="w-full bg-white px-6 py-16 sm:px-10 lg:px-20">
      <div className="mx-auto w-full ">
        {/* Header */}
        <div className="grid grid-cols-3 items-center pb-6">
          <div />
          <div className="flex justify-center">
            <PiFlowerLotusFill className="text-3xl text-amber-400" />
          </div>
          <div className="text-center text-base text-gray-900">
            Sticky tape solution
          </div>
        </div>


        {/* Row 02 - Transaction fees */}
        <div className="grid grid-cols-3 items-center border-b border-gray-100 px-6 py-6">
          <div className="flex items-baseline gap-3">
            <span className="text-xs font-medium text-indigo-500">02</span>
            <span className="text-lg text-gray-900">Transaction fees</span>
          </div>
          <div className="text-center text-base text-gray-900">5% + 50¢</div>
          <div className="text-center text-base text-gray-900">
            + 2.9% — 12% + 50¢
          </div>
        </div>

        {/* Row 03 - Additional payment methods */}
        <div className="grid grid-cols-3 items-center border-b border-gray-100 px-6 py-6">
          <div className="flex items-baseline gap-3">
            <span className="text-xs font-medium text-indigo-500">03</span>
            <span className="text-lg text-gray-900">
              Additional payment methods
            </span>
          </div>
          <div className="flex justify-center">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500">
              <FaCheck className="text-xs text-white" />
            </span>
          </div>
          <div className="text-center text-base text-gray-900">
            + 0.5% — 1%
          </div>
        </div>

        {/* Row 04 - Global currency support */}
        <div className="grid grid-cols-3 items-center border-b border-gray-100 px-6 py-6">
          <div className="flex items-baseline gap-3">
            <span className="text-xs font-medium text-indigo-500">04</span>
            <span className="text-lg text-gray-900">
              Global currency support
            </span>
          </div>
          <div className="flex justify-center">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500">
              <FaCheck className="text-xs text-white" />
            </span>
          </div>
          <div className="text-center text-base text-gray-900">
            + 0.5% — 1%
          </div>
        </div>
      </div>
    </div>
  );
}