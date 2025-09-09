import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md fixed w-full z-10">
      <div className="text-xl font-bold">Leo9 Studio</div>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-6">
        <li className="hover:text-purple-500 cursor-pointer">Home</li>
        <li className="hover:text-purple-500 cursor-pointer">About</li>
        <li className="hover:text-purple-500 cursor-pointer">Services</li>
        <li className="hover:text-purple-500 cursor-pointer">Contact</li>
      </ul>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button onClick={() => setOpen(!open)}>
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="absolute top-16 left-0 w-full bg-white flex flex-col items-center gap-4 p-4 md:hidden shadow-lg">
          <li className="hover:text-purple-500 cursor-pointer">Home</li>
          <li className="hover:text-purple-500 cursor-pointer">About</li>
          <li className="hover:text-purple-500 cursor-pointer">Services</li>
          <li className="hover:text-purple-500 cursor-pointer">Contact</li>
        </ul>
      )}
    </nav>
  );
}

