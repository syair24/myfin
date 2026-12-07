'use client';
import { AlignLeft, Bell } from 'lucide-react';

export default function Navbar({ onMenuClick }) {
  return (
    <nav className=" top-0 left-0 right-0 w-full bg-background border-b border-zinc-300 ">
      <div className=" mx-auto h-16 flex items-center justify-between px-10">
        {/* Logo */}
        <button
          className="text-xl font-bold text-primary cursor-pointer"
          onClick={onMenuClick}
        >
          <AlignLeft size={24} strokeWidth={2} />
        </button>

        {/* username */}
        <div className="gap-3 flex items-center justify-center">
          <button className="cursor-pointer">
            <Bell size={22} strokeWidth={2} />
          </button>
          <div className="h-6 w-0.5 bg-zinc-300 hidden md:flex"></div>
          <button className="hidden md:flex cursor-pointer -translate-y-0.5">
            SYAIR SURYA SAMUDRA
          </button>
        </div>
      </div>
    </nav>
  );
}
