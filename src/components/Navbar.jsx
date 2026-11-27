import React, { useState } from 'react';
import { 
  UtensilsCrossed, 
  ShoppingBag, 
  Search, 
  Lock, 
  MessageCircle, 
  Menu as MenuIcon, 
  X,
  User
} from 'lucide-react';
import { NavLink, Link, useNavigate } from 'react-router-dom';

export const Navbar = ({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenAdmin,
  searchQuery,
  setSearchQuery,
  currency = '₦',
  whatsappNumber = '07068371295',
  currentCustomer = null,
  onOpenCustomerAuth = () => {},
  onOpenCustomerAccount = () => {},
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const navigate = useNavigate();

  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '');
  const directWhatsAppUrl = `https://wa.me/${cleanPhone.startsWith('0') ? '234' + cleanPhone.slice(1) : cleanPhone}?text=${encodeURIComponent("Hello ROMEE Go-Bite Eatery! I'd like to make an inquiry.")}`;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/menu');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-xs font-semibold tracking-wide transition-colors ${
      isActive
        ? 'text-mustard font-bold border-b-2 border-mustard pb-1'
        : 'text-slate-200 hover:text-mustard'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `w-full text-left px-3 py-3 rounded-lg text-xs font-semibold block transition-colors min-h-[44px] flex items-center ${
      isActive
        ? 'bg-petrol-900 text-mustard font-bold'
        : 'text-slate-200 hover:text-mustard hover:bg-petrol-900/60'
    }`;

  return (
    <header className="bg-petrol-900 border-b border-petrol-800/80 sticky top-0 z-40 text-white transition-all shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo with Official Restaurant Emblem */}
          <Link 
            to="/" 
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl overflow-hidden bg-black/80 border border-mustard/40 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform p-1">
              <img 
                src="/images/romee-logo.jpg" 
                alt="ROMEE Eatery Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col text-left">
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-mustard transition-colors">
                  ROMEE
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider text-mustard bg-petrol-950/80 px-2 py-0.5 rounded-full border border-mustard/30">
                  Go-Bite
                </span>
              </div>
              <span className="text-[10px] text-slate-300 font-medium italic -mt-0.5 tracking-tight hidden sm:inline">
                ...serving the difference
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-5 xl:gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/delights" className={navLinkClass}>
              Delights
            </NavLink>
            <NavLink to="/menu" className={navLinkClass}>
              Menu
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact-us" className={navLinkClass}>
              Contact Us
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Virtual Tour
            </NavLink>
            <NavLink to="/outlets" className={navLinkClass}>
              Outlets
            </NavLink>
            <NavLink to="/faqs" className={navLinkClass}>
              FAQs
            </NavLink>
          </nav>

          {/* Right Action Icons: Search, Contact Us, Cart, Admin */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            
            {/* Search Input on Desktop */}
            <form onSubmit={handleSearchSubmit} className="relative hidden xl:block w-36">
              <input
                type="text"
                placeholder="Search food..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => {
                  if (window.location.pathname !== '/menu' && window.location.pathname !== '/delights') {
                    navigate('/delights');
                  }
                }}
                className="w-full bg-petrol-950/70 border border-petrol-700 rounded-full py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-mustard transition-all"
              />
              <Search className="w-3.5 h-3.5 text-slate-300 absolute left-2.5 top-2.5 pointer-events-none" />
              {searchQuery && (
                <button 
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2 text-xs text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </form>

            {/* Mobile Search Toggle */}
            <button
              onClick={() => {
                setShowSearchInput(!showSearchInput);
                if (!showSearchInput && window.location.pathname !== '/menu' && window.location.pathname !== '/delights') {
                  navigate('/delights');
                }
              }}
              className="xl:hidden min-h-[44px] min-w-[44px] p-2.5 text-slate-200 hover:text-mustard shrink-0 flex items-center justify-center rounded-full hover:bg-petrol-800/60 transition-colors"
              title="Search menu"
              aria-label="Search food menu"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Contact Us Page Button */}
            <Link
              to="/contact-us"
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full border border-slate-300/40 hover:border-mustard text-xs font-semibold text-slate-200 hover:text-mustard transition-colors shrink-0"
              title="Contact Us & Outlets"
            >
              <MessageCircle className="w-3.5 h-3.5 text-mustard" />
              <span>Contact us</span>
            </Link>

            {/* Customer Account Pill */}
            {currentCustomer ? (
              <button
                onClick={onOpenCustomerAccount}
                className="flex items-center gap-2 px-3 py-1.5 min-h-[40px] rounded-full bg-petrol-800 hover:bg-petrol-700 border border-mustard/40 text-xs font-semibold text-white transition-all shadow-sm shrink-0"
                title="My Customer Account & Past Orders"
                aria-label="Customer account and order history"
              >
                <div className="w-5 h-5 rounded-full bg-mustard text-petrol-950 flex items-center justify-center font-black text-[10px]">
                  {currentCustomer.name ? currentCustomer.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="hidden sm:inline max-w-[80px] truncate text-slate-100">
                  {currentCustomer.name ? currentCustomer.name.split(' ')[0] : 'Account'}
                </span>
              </button>
            ) : (
              <button
                onClick={onOpenCustomerAuth}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-full bg-petrol-800/80 hover:bg-petrol-800 border border-slate-700 hover:border-mustard text-xs font-semibold text-slate-200 hover:text-mustard transition-colors shrink-0"
                title="Sign in or create account to track orders"
                aria-label="Sign in or create customer account"
              >
                <User className="w-3.5 h-3.5 text-mustard" />
                <span>Sign In</span>
              </button>
            )}

            {/* Shopping Plate / Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-1.5 sm:gap-2 bg-mustard hover:bg-mustard-hover text-petrol-950 font-bold px-3 sm:px-4 py-2 min-h-[44px] rounded-full text-xs shadow-md transition-all hover:scale-105 shrink-0"
              aria-label={`Shopping cart with ${cartCount} items, total ${currency}${cartTotal.toLocaleString()}`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-bold">
                {currency}{cartTotal.toLocaleString()}
              </span>
              {cartCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-petrol-950 text-white text-[10px] font-black flex items-center justify-center -ml-0.5">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Portal Button - Always Visible, High Contrast, shrink-0 */}
            <Link
              to="/admin"
              className="min-h-[44px] min-w-[44px] p-2.5 text-mustard hover:text-white bg-petrol-950/80 hover:bg-petrol-800 rounded-full border border-mustard/40 transition-all shrink-0 flex items-center justify-center shadow-sm"
              title="Admin Portal (Super Admin Login: /admin)"
              aria-label="Admin Portal Sign In"
            >
              <Lock className="w-4 h-4" />
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-h-[44px] min-w-[44px] p-2 text-white hover:text-mustard focus:outline-none shrink-0 flex items-center justify-center rounded-full hover:bg-petrol-800/60"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Expandable */}
        {showSearchInput && (
          <div className="lg:hidden pb-3 pt-1">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search swallows, rice, combos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-petrol-950 border border-petrol-700 rounded-full py-2 pl-9 pr-4 text-xs text-white placeholder-slate-400 focus:outline-none"
                autoFocus
              />
              <Search className="w-4 h-4 text-mustard absolute left-3 top-2.5 pointer-events-none" />
            </form>
          </div>
        )}

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-petrol-800 bg-petrol-950 text-xs space-y-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Home
            </NavLink>
            <NavLink
              to="/delights"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Culinary Delights & Combos
            </NavLink>
            <NavLink
              to="/menu"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Our Master Menu
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              About Us & Leadership Staff
            </NavLink>
            <NavLink
              to="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Contact Us & Locations
            </NavLink>
            <NavLink
              to="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Virtual Tour & Ambience
            </NavLink>
            <NavLink
              to="/outlets"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Physical Outlets & Seating
            </NavLink>
            <NavLink
              to="/faqs"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileNavLinkClass}
            >
              Help & FAQs
            </NavLink>

            {/* Mobile Customer Account Button */}
            {currentCustomer ? (
              <button
                onClick={() => {
                  onOpenCustomerAccount();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-white hover:bg-petrol-900 rounded-lg flex items-center gap-2 font-semibold border-t border-petrol-800 pt-3"
              >
                <div className="w-5 h-5 rounded-full bg-mustard text-petrol-950 flex items-center justify-center font-black text-[10px]">
                  {currentCustomer.name ? currentCustomer.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span>My Account ({currentCustomer.name})</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  onOpenCustomerAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-mustard hover:bg-petrol-900 rounded-lg flex items-center gap-2 font-semibold border-t border-petrol-800 pt-3"
              >
                <User className="w-4 h-4" />
                <span>Sign In / Create Account (Track Orders)</span>
              </button>
            )}

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-left px-3 py-2 text-emerald-400 hover:bg-petrol-900 rounded-lg flex items-center gap-2 pt-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us: 07068371295</span>
            </a>
            <Link
              to="/admin"
              onClick={() => {
                if (onOpenAdmin) onOpenAdmin();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-mustard hover:bg-petrol-900 rounded-lg flex items-center gap-2 border-t border-petrol-800 pt-3 font-bold"
            >
              <Lock className="w-4 h-4 text-mustard" />
              <span>Admin Management Portal (/admin)</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
