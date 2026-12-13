import React from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/logo.png";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

const linkStyle = ({ isActive }) =>
  `px-4 py-1.5 rounded-full ${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-indigo-50"}`;

function Nav() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white px-6 py-3 flex flex-wrap items-center justify-between gap-3 font-medium">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
        <img src={Logo} alt="MediScan logo" className="w-9 h-9 rounded-lg object-cover" />
        MediScan
      </Link>

      <div className="flex items-center gap-2">
        <NavLink to="/" className={linkStyle}>Home</NavLink>
        <NavLink to="/about" className={linkStyle}>About</NavLink>
        <SignedIn>
          <NavLink to="/allreports" className={linkStyle}>Reports</NavLink>
        </SignedIn>
      </div>

      <div>
        <SignedOut>
          <div className="border border-indigo-600 text-indigo-600 rounded-full px-4 py-1.5">
            <SignInButton />
          </div>
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </nav>
  );
}

export default Nav;