"use client";

import Link from "next/link";

import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ChevronRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  // Static year, no hydration mismatch
  const currentYear = "2026";

  const phoneNumber = "+8801718131859";
  const whatsappLink = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}`;
  const emailAddress = "info.panjabi.ghor@gmail.com";
  const googleMapsLink = "https://maps.google.com/?q=Dhaka,Bangladesh";

  const facebookLink = "https://www.facebook.com/PGPanjabiGhor";
  const instagramLink = "https://www.instagram.com/pg_panjabi_ghor";
  const twitterLink = "https://twitter.com/yourpage";
  const youtubeLink = "https://youtube.com/@yourchannel";

  const informationLinks = [
    { name: "Specials", href: "/specials" },
    { name: "New Products", href: "/new-products" },
    { name: "Top Sellers", href: "/top-sellers" },
    { name: "Our Stores", href: "/stores" },
    { name: "About Us", href: "/about" },
  ];

  const accountLinks = [
    { name: "My Account", href: "/account" },
    { name: "Login/Register", href: "/login" },
    { name: "My Orders", href: "/orders" },
    { name: "My Credit Slips", href: "/credit-slips" },
    { name: "My Addresses", href: "/addresses" },
  ];

  const serviceLinks = [
    { name: "Site Map", href: "/sitemap" },
    { name: "Special", href: "/specials" },
    { name: "Returns", href: "/returns" },
    { name: "Order History", href: "/orders" },
    { name: "My Account", href: "/account" },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      {/* CONTACT BAR - unchanged */}
      <div className="border-b border-gray-700">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#dc3545]/10 text-[#dc3545] transition-colors group-hover:bg-[#dc3545] group-hover:text-white">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white transition-colors group-hover:text-[#dc3545]">{phoneNumber}</h4>
                <p className="text-xs text-gray-400">Free support line (WhatsApp)</p>
              </div>
            </a>

            <a href={`mailto:${emailAddress}`} className="group flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f0ad4e]/10 text-[#f0ad4e] transition-colors group-hover:bg-[#f0ad4e] group-hover:text-white">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white transition-colors group-hover:text-[#f0ad4e]">{emailAddress}</h4>
                <p className="text-xs text-gray-400">Orders Support</p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f0ad4e]/10 text-[#f0ad4e]">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Mon - Fri / 8:00 - 18:00</h4>
                <p className="text-xs text-gray-400">Working Days/Hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN FOOTER - unchanged */}
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <div className="text-2xl font-bold tracking-wider">
                <span className="text-[#185c3b]">P</span>
                <span className="text-[#df1029]">G</span>
                <span className="ml-2 text-white">PANJABI GHOR</span>
              </div>
              <p className="mt-1 text-xs font-medium tracking-wide text-[#4caf50]">We Believe in Quality</p>
            </Link>

            <p className="text-sm leading-relaxed text-gray-400">
              We believe in quality. Discover premium Panjabis, crafted with the finest fabrics and traditional elegance for every occasion.
            </p>

            <div className="pt-2">
              <h4 className="mb-3 text-sm font-bold text-white">Contact info:</h4>
              <a href={googleMapsLink} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-2 text-sm text-gray-400 transition-colors hover:text-[#dc3545]">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#dc3545]" />
                <span>123 Panjabi Market, Dhanmondi,<br />Dhaka, Bangladesh</span>
              </a>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a href={facebookLink} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 transition-all hover:-translate-y-1 hover:text-[#1877F2]"><FaFacebookF size={20} /></a>
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 transition-all hover:-translate-y-1 hover:text-[#E1306C]"><FaInstagram size={21} /></a>
              <a href={twitterLink} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-gray-400 transition-all hover:-translate-y-1 hover:text-[#1DA1F2]"><FaTwitter size={21} /></a>
              <a href={youtubeLink} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-gray-400 transition-all hover:-translate-y-1 hover:text-[#FF0000]"><FaYoutube size={22} /></a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Information</h3>
            <ul className="space-y-3">
              {informationLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
                    <ChevronRight size={14} className="text-gray-600" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">My Account</h3>
            <ul className="space-y-3">
              {accountLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
                    <ChevronRight size={14} className="text-gray-600" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Customer Service</h3>
            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
                    <ChevronRight size={14} className="text-gray-600" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* COPYRIGHT BAR - static year, no hydration risk */}
      <div className="border-t border-gray-700 bg-[#111111] py-6">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center text-xs text-gray-400">
            © {currentYear}{" "}
            <span className="font-semibold text-white">Panjabi Ghor</span>. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-400">
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}