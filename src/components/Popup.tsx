import { useState } from "react"
import { FaTimes } from "react-icons/fa"

export function Popup() {
  const [showCoupon, setShowCoupon] = useState(true)

  if (!showCoupon) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative w-full max-w-[92vw] overflow-hidden rounded-2xl bg-secondary-green shadow-2xl sm:max-w-4xl">
        {/* Close Button */}
        <button
          onClick={() => setShowCoupon(false)}
          aria-label="Close popup"
          className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-md transition hover:scale-105 hover:bg-white sm:right-4 sm:top-4 sm:h-10 sm:w-10"
        >
          <FaTimes size={15} className="sm:hidden" />
          <FaTimes size={18} className="hidden sm:block" />
        </button>

        {/* Main Content */}
        <div className="flex flex-col">
          {/* Image */}
          <div className="relative flex max-h-[30vh] items-center justify-center bg-white sm:max-h-none">
            <img
              src="/assets/images/Popup.png
              "
              alt="Nelson Lee Tree Farm Chili Cook-Off"
              className="h-full max-h-[30vh] w-full object-contain sm:h-auto sm:max-h-none"
            />
          </div>

          {/* Content */}
        </div>
      </div>
    </div>
  )
}
