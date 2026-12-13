"use client";

import { FileText, MessageCircle } from "lucide-react";

export default function FloatingButtons() {
  // 1. Replace with your actual Google Form link
  const googleFormUrl = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
  
  // 2. Replace with your WhatsApp number
  const whatsappNumber = "8801718131859"; 
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hello%2C%20I%20want%20to%20place%20an%20order.`;

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-[60] flex flex-col items-end gap-3">
      
      {/* Blue Google Form Button - "Order Now" */}
      <a
        href={googleFormUrl}
        target="_blank"
        rel="noopener noreferrer"
        // Using animate-bounce, with a slight delay so they don't bounce at the exact same time
        className="group flex h-11 animate-bounce items-center justify-center gap-2 rounded-full bg-blue-600 px-4 text-sm font-medium text-white shadow-lg transition-all duration-300 [animation-delay:0.2s] hover:scale-105 hover:bg-blue-700 hover:shadow-xl"
        aria-label="Order Now"
      >
        <FileText size={20} className="transition-transform group-hover:-rotate-12" />
        <span>Order Now</span>
      </a>

      {/* Green WhatsApp Button - "Contact Now" */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-11 animate-bounce items-center justify-center gap-2 rounded-full bg-green-500 px-4 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-green-600 hover:shadow-xl"
        aria-label="Contact Now"
      >
        {/* Pulsing ring effect - adjusted to match the pill shape */}
        <span className="absolute inset-0 inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-40"></span>
        
        <MessageCircle size={20} className="relative z-10" />
        <span className="relative z-10">Contact Now</span>
      </a>

    </div>
  );
}