import { Button } from "./ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export function Header() {
  return (
    <header className="bg-gray-100 text-black shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 justify-items-stretch py-4">
          {/* Logo */}
          <div className="col-span-1 flex flex-start items-center justify-items-start gap-2">
            <Link to="/" className="cursor-pointer">
              <img src={logo} alt="GenZ Wave Logo" className="h-10" />
            </Link>
            <div className="flex flex-col items-start justify-items-start text-center">
              <h1 className="text-2xl font-bold uppercase text-cyan-900">GENZWave</h1>
              <span className="text-xs text-teal-900">Counseling & Consulting</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-end space-x-8">
            <Link to="/home" className="text-black hover:text-slate-700 transition-colors">
              Home
            </Link>
            <Link to="/services" className="text-black hover:text-slate-700 transition-colors">
              Services
            </Link>
            <Link to="/about" className="text-black hover:text-slate-700 transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-black hover:text-slate-700 transition-colors">
              Contact
            </Link>
            <button className="px-6 py-2 bg-slate-100 text-slate-800 font-regular rounded-sm shadow-md hover:bg-slate-700 hover:text-white transition delay-100 duration-300 ease-in-out cursor-pointer">Get Started</button>
          </nav>
      </div>
      </div>
    </header>
  );
}