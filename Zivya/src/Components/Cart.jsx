import React from "react";

const Cart = ({ cart, removeItem}) => {

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="min-h-screen bg-[#FFF8FA] px-5 py-12">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-sm text-[#BE185D] tracking-widest font-semibold">
            ZIVYA / YOUR BAG
          </p>

          <h1 className="text-4xl font-bold text-gray-800 mt-3">
            Shopping Bag
          </h1>

          <p className="text-gray-500 mt-2">
            Your style, your choices.
          </p>
        </div>

        {cart.length === 0 ? (

          /* Empty Cart */
          <div className="bg-white rounded-3xl p-14 text-center shadow-sm">
            <div className="text-6xl mb-5">🛍️</div>

            <h2 className="text-2xl font-bold text-gray-800">
              Your bag is empty
            </h2>

            <p className="text-gray-500 mt-3">
              Looks like you haven't added anything yet.
            </p>

            <button className="mt-7 bg-[#BE185D] text-white px-8 py-3 rounded-full hover:bg-[#9D174D]">
              Continue Shopping
            </button>
          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Product List */}
            <div className="lg:col-span-2">

              <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-bold text-gray-800">
                  Your Items ({cart.length})
                </h2>

                <button className="text-sm text-[#BE185D] hover:underline">
                  Clear Cart
                </button>
              </div>

              <div className="space-y-5">

                {cart.map((item, index) => (

                  <div
                    key={`${item.id}-${index}`}
                    className="bg-white rounded-2xl p-5 flex flex-col sm:flex-row gap-6 shadow-sm border border-pink-100"
                  >

                    {/* Image */}
                    <div className="bg-[#FFF5F8] rounded-xl w-full sm:w-36 h-36 flex items-center justify-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-28 h-28 object-contain"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">

                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {item.title}
                        </h3>

                        <p className="text-sm text-gray-400 mt-2">
                          ZIVYA Collection
                        </p>

                        <p className="text-xl font-bold text-[#BE185D] mt-3">
                          ${item.price}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-5">

                        {/* Quantity */}
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button 
                          className="px-4 py-2 hover:bg-pink-50">
                            −
                          </button>

                          <span className="px-3 font-medium">
                            {item.quantity || 1}
                          </span>

                          <button className="px-4 py-2 hover:bg-pink-50">
                            +
                          </button>
                        </div>

                        {/* Remove */}
                        <button className="text-sm text-red-500 hover:text-red-700"
                        onClick={() =>removeItem(item.id)}>
                          Remove ✕
                        </button>

                      </div>

                    </div>
                  </div>

                ))}

              </div>

              <button className="mt-7 text-[#BE185D] font-medium hover:underline">
                ← Continue Shopping
              </button>

            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">

              <div className="bg-white rounded-2xl p-7 shadow-sm border border-pink-100 sticky top-8">

                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  Order Summary
                </h2>

                <div className="flex justify-between text-gray-500 mb-4">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-500 mb-4">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">
                    FREE
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-5 mt-5">

                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-800">
                      Total
                    </span>

                    <span className="text-2xl font-bold text-[#BE185D]">
                      ${total.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mt-2">
                    Taxes included where applicable.
                  </p>

                </div>

                {/* Promo Code */}
                <div className="mt-7">
                  <label className="text-sm font-semibold text-gray-700">
                    Have a promo code?
                  </label>

                  <div className="flex gap-2 mt-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="w-full min-w-0 border border-gray-200 rounded-lg px-3 py-3 outline-none focus:border-pink-400"
                    />

                    <button className="bg-[#FCE7F3] text-[#BE185D] px-4 rounded-lg font-semibold">
                      Apply
                    </button>
                  </div>
                </div>

                {/* Checkout */}
                <button className="w-full bg-[#BE185D] hover:bg-[#9D174D] text-white py-3.5 rounded-xl mt-7 font-semibold transition">
                  Proceed to Checkout →
                </button>

                <p className="text-center text-xs text-gray-400 mt-4">
                  Secure checkout • Happy Shopping
                </p>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;