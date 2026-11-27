import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Utensils, MessageSquare, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#F4F6F9]">
      <div className="max-w-md w-full text-center bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-card-soft space-y-6">
        
        {/* Visual Badge */}
        <div className="w-20 h-20 rounded-full bg-mustard/20 border-2 border-mustard text-petrol-900 mx-auto flex items-center justify-center font-serif text-3xl font-black">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-serif font-black text-slate-900">
            Plate Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            The link you followed has moved, was mistyped, or is no longer on our menu. Let us get you back on track to delicious dining in Adebayo.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <Link
            to="/"
            className="w-full py-3 rounded-xl bg-petrol-900 hover:bg-petrol-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            <Home className="w-4 h-4 text-mustard" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            to="/menu"
            className="w-full py-3 rounded-xl bg-mustard hover:bg-mustard-hover text-petrol-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Utensils className="w-4 h-4 text-petrol-950" />
            <span>Explore Menu & Combos</span>
          </Link>

          <Link
            to="/contact-us"
            className="w-full py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
            <span>Customer Concierge & Support</span>
          </Link>
        </div>

        <div className="pt-2 text-[11px] text-slate-400">
          ROMEE Go-Bite Eatery - Adebayo, Ado-Ekiti
        </div>

      </div>
    </div>
  );
};
