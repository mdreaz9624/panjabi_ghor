

import { Leaf } from "lucide-react";

export default function Logo() {
  return (
    <div
      className="
        relative flex h-[100px] w-[225px]
        shrink-0 items-center justify-center
        sm:h-[105px] sm:w-[235px]
      "
      aria-label="Panjabi Ghor - We Believe in Quality"
    >
      {/* Main Logo Letters */}
      <div className="absolute left-[65px] top-[8px] flex items-center">
        
        {/* P */}
        <span className="
          font-serif text-[65px] font-black
          leading-[0.9] tracking-[-10px]
          text-[#185c3b]
          sm:text-[72px]
        ">
          P
        </span>

        {/* G */}
        <span className="
          -ml-[5px] font-serif text-[65px]
          font-black leading-[0.9]
          tracking-[-10px] text-[#df1029]
          sm:text-[72px]
        ">
          G
        </span>

        {/* Leaves */}
        <div className="
          absolute -right-[2px] -top-[16px]
          flex rotate-[-20deg] items-center
          text-[#185c3b]
          sm:-right-[5px] sm:-top-[19px]
        ">
          <Leaf
            size={29}
            fill="currentColor"
            strokeWidth={1.2}
            className="-rotate-[35deg]"
          />

          <Leaf
            size={37}
            fill="currentColor"
            strokeWidth={1.2}
            className="-ml-2 rotate-[30deg]"
          />
        </div>

        {/* Brand Name */}
        <span className="
          absolute bottom-[7px] left-[42px]
          z-10 whitespace-nowrap
          font-serif text-[12px] font-bold
          tracking-normal text-[#185c3b]
          sm:bottom-[9px] sm:text-[13px]
        ">
          {/* Panjabi Ghor */}
        </span>
      </div>

      {/* Tagline */}
      <p className="
        absolute bottom-[1px] left-0 w-full
        whitespace-nowrap text-center
        font-serif text-[17px] font-bold
        leading-tight tracking-[-0.5px]
        text-[#185c3b]
        sm:text-[20px]
      ">
        We Believe in Quality
      </p>
    </div>
  );
}
