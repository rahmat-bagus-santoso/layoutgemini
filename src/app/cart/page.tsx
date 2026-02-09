export default function CartPage() {
  return (
    <div className="min-h-screen bg-[#fafaf9] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif italic text-5xl mb-12 border-b border-zinc-200 pb-6">Your Collection</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="md:col-span-2 space-y-8">
            {/* Item Placeholder */}
            {[1, 2].map((i) => (
              <div key={i} className="flex gap-6 border-b border-zinc-100 pb-8">
                <div className="w-24 h-32 bg-zinc-200"></div>
                <div className="flex-1 flex justify-between">
                  <div>
                    <h3 className="font-serif italic text-xl">Product Title {i}</h3>
                    <p className="text-[10px] uppercase text-zinc-400 tracking-widest mt-1">Category</p>
                    <button className="text-[10px] uppercase underline mt-6">Remove</button>
                  </div>
                  <span className="font-light">$120.00</span>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white border border-zinc-200 p-8 h-fit space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-widest">Order Summary</h3>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Subtotal</span>
              <span>$240.00</span>
            </div>
            <div className="border-t border-zinc-100 pt-4 flex justify-between font-bold">
              <span>Total</span>
              <span>$240.00</span>
            </div>
            <button className="w-full bg-zinc-900 text-white py-4 text-[10px] font-black uppercase tracking-widest">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}