import React, { useState } from 'react';
import { Bot, X } from 'lucide-react';

const MobileReserveFAB: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 md:hidden">
      {/* Reserve Sheet */}
      {open && (
        <div className="mb-3 w-64 rounded-2xl border border-purple-500/30 bg-black/80 backdrop-blur p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-purple-200">Quick Reserve</span>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-purple-300">
              <X size={16} />
            </button>
          </div>
          <p className="text-xs text-gray-300 mb-3">Secure your seat instantly via Razorpay.</p>
          <a
            href="https://rzp.io/rzp/02YWmrZ"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex justify-center items-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2.5 px-4 rounded-xl transition-colors duration-300"
            onClick={() => setOpen(false)}
          >
            Reserve Now
          </a>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Reserve"
        className="rounded-full p-4 shadow-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-colors duration-300"
      >
        <Bot size={22} />
      </button>
    </div>
  );
};

export default MobileReserveFAB; 