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
        </nav>
      </div>
    </header>
  );
}

export default TopNav;
