"use client";

import { useState } from "react";
import { Button, InputGroup, TextField } from "@heroui/react";
import { useTheme } from "next-themes";
import Link from "next/link";

import {
  Menu, X, Search, Heart, User, ShoppingCart, Phone,
  Grid2X2, Sun, Moon, ChevronDown,
} from "lucide-react";

import Logo from "./Logo";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOffer, setShowOffer] = useState(true);
  const { theme, setTheme } = useTheme();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Brand", href: "/brand" },
    { name: "Discounted Products", href: "/discounted-products" },
    { name: "Track Order", href: "/track-order" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full shadow-md">
      {showOffer && (
        <div className="relative flex h-8 items-center justify-center bg-[#0f5132] px-4 text-sm font-medium text-white">
          <p>🔥 Eid Offer Discount Price Coming Soon</p>
          <button onClick={() => setShowOffer(false)} className="absolute right-3 text-lg transition-colors hover:text-red-300" aria-label="Close offer">
            <X size={17} />
          </button>
        </div>
      )}

      <div className="flex h-7 items-center justify-between bg-[#dc3545] px-4 text-white">
        <a href="tel:+8801718131859" className="flex items-center gap-2 text-xs transition hover:text-gray-200">
          <Phone size={14} /> +880 1718131859
        </a>
        <button className="flex items-center gap-2 text-xs transition hover:text-gray-200">
          <span>🇺🇸</span> English <ChevronDown size={12} />
        </button>
      </div>

      <div className="flex min-h-[100px] items-center justify-between gap-3 border-b border-gray-200 bg-gray-50 px-3 md:px-6 dark:border-zinc-800 dark:bg-gray-800">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Panjabi Ghor Home">
          <Logo />
        </Link>

        {/* Desktop Search - v3 InputGroup */}
        <div className="hidden flex-1 justify-center px-6 md:flex">
          <TextField aria-label="Search products" className="w-full max-w-xl">
            <InputGroup className="rounded-full">
              <InputGroup.Prefix>
                <Search size={18} className="text-[#0f5132] dark:text-[#2a9d63]" />
              </InputGroup.Prefix>
              <InputGroup.Input placeholder="Search for premium panjabis..." />
            </InputGroup>
          </TextField>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-5">
          <Button isIconOnly variant="ghost" className="text-[#0f5132] md:hidden dark:text-[#2a9d63]" aria-label="Search">
            <Search size={22} />
          </Button>

          <Link href="/wishlist" className="group relative flex flex-col items-center" aria-label="Wishlist">
            <div className="relative">
              <Heart size={24} className="text-[#0f5132] transition-colors group-hover:text-[#dc3545]" />
              <span className="absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#dc3545] text-[10px] font-bold text-white">0</span>
            </div>
            <span className="mt-1 hidden text-[11px] font-bold text-gray-800 transition-colors group-hover:text-[#dc3545] sm:block dark:text-gray-200">Wishlist</span>
          </Link>

          <Link href="auth/signin" className="group flex items-center gap-2">
            <User size={24} className="text-[#dc3545] transition-colors group-hover:text-[#0f5132]" />
            <div className="hidden flex-col md:flex">
              <span className="text-xs font-bold text-gray-900 transition-colors group-hover:text-[#dc3545] dark:text-gray-100">Account</span>
              <span className="text-[11px] text-gray-600 dark:text-gray-400">Login / Register</span>
            </div>
          </Link>

          <Link href="/cart" className="group relative flex items-center gap-2">
            <div className="relative">
              <ShoppingCart size={24} className="text-[#dc3545] transition-colors group-hover:text-[#0f5132]" />
              <span className="absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#0f5132] text-[10px] font-bold text-white">0</span>
            </div>
            <div className="hidden flex-col md:flex">
              <span className="text-xs font-bold text-gray-900 transition-colors group-hover:text-[#dc3545] dark:text-gray-100">My Cart</span>
              <span className="text-[11px] font-medium text-[#0f5132] dark:text-[#2a9d63]">৳0.00</span>
            </div>
          </Link>

          <Button isIconOnly variant="ghost" className="text-gray-700 dark:text-gray-300" onPress={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
          </Button>

          <Button isIconOnly variant="ghost" className="text-[#0f5132] md:hidden dark:text-[#2a9d63]" onPress={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle navigation">
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </Button>
        </div>
      </div>

      <div className="hidden min-h-[50px] items-center bg-[#0f5132] px-3 md:flex">
        <Button variant="secondary" className="h-[38px] min-w-[200px] justify-between bg-white px-4 font-bold text-[#0f5132] transition-colors hover:bg-[#dc3545] hover:text-white">
          <span className="flex items-center gap-3"><Grid2X2 size={18} /> All Categories</span>
          <ChevronDown size={15} />
        </Button>
        <ul className="flex h-full items-center gap-8 px-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className="text-sm font-medium text-white transition-colors hover:text-[#ffb3b8]">{link.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {isMenuOpen && (
        <div className="absolute w-full border-t border-default-200 bg-background p-4 shadow-lg md:hidden">
          <TextField aria-label="Search products" className="mb-4">
            <InputGroup>
              <InputGroup.Prefix>
                <Search size={18} className="text-[#0f5132]" />
              </InputGroup.Prefix>
              <InputGroup.Input placeholder="Search products..." />
            </InputGroup>
          </TextField>

          <ul className="flex flex-col gap-1">
            <li>
              <Link href="/categories" onClick={() => setIsMenuOpen(false)} className="flex items-center rounded-md bg-[#0f5132]/10 p-3 font-semibold text-[#0f5132] transition-colors hover:bg-[#0f5132]/20">
                <Grid2X2 size={18} className="mr-3" /> All Categories
              </Link>
            </li>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} onClick={() => setIsMenuOpen(false)} className="block rounded-md p-3 font-medium text-foreground transition-colors hover:bg-[#dc3545]/10 hover:text-[#dc3545]">{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}