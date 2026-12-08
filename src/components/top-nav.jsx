import Logo from "../assets/logo2.png";
import { Search, ShoppingCart } from "lucide-react";
import { NavLink } from "react-router";

function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-2">
          <img
            className="h-10 w-10 rounded-full object-cover"
            src={Logo}
            alt="logo"
          />
          <span className="text-xl font-bold text-gray-900">Foodie</span>
        </div>
        <nav className="hidden items-center gap-7 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `border-b-2 py-2 text-sm font-medium transition ${
                isActive
                  ? "border-orange-600 text-orange-700"
                  : "border-transparent text-gray-600 hover:text-orange-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/menu"
            className={({ isActive }) =>
              `border-b-2 py-2 text-sm font-medium transition ${
                isActive
                  ? "border-orange-600 text-orange-700"
                  : "border-transparent text-gray-600 hover:text-orange-600"
              }`
            }
          >
            Menu
          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `border-b-2 py-2 text-sm font-medium transition ${
                isActive
                  ? "border-ornage-600 text-orange-700"
                  : "border-transparent text-gray-600 hover:text-orange-600"
              }`
            }
          >
            My Orders
          </NavLink>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-2 rounded-full border border-gray-200 bg-{#faf8f5} px-4 py-2.5 sm:flex">
            <Search size={16} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search Jollof,Pizza, Suya...."
              className="w-36 bg-transparent text-xs text-gray-700 outline-none placeholder:text-gray-400 md:w-44"
            />
          </div>

          <button className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-orange-50 hover:text-orange-600">
            <ShoppingCart size={21} />

            <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-700 text-[10px] font-bold text-white">
              3
            </span>
          </button>

          <button className="flex items-center gap-2 rounded-full border border-gray-200 bg-[#faf8f5]py-1 pl-1 pr-3 transition hover:bg-orange-50">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-800 text-xs font-bold text-white">
              DA
            </span>

            <span className="hidden text-xs font-semibold text-gray-800 sm:block">
              David
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default TopNav;
