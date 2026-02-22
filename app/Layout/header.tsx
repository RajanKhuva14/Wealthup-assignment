"use client";

import Image from "next/image";

export const Header = () => {
  return (
    <header className="w-full px-6 py-6">
      <div
        className="flex flex-row items-center justify-between gap-1 py-0"
        style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
      >
        <div className="flex flex-col items-start gap-1 flex-none">
          <h1
            className="text-[#294F7C] font-normal leading-[34px]"
            style={{ fontSize: "28px" }}
          >
            Good Morning, <span className="font-bold">Ankit!</span>
          </h1>
          <p
            className="text-[#294F7C] font-normal leading-[27px] w-full max-w-[686px]"
            style={{ fontSize: "22px" }}
          >
            At <span className="font-bold">28</span>, your income is strong, but
            your wealth efficiency is lagging.
          </p>
        </div>

        <div
          className="flex flex-row items-center gap-2 px-5 py-3 rounded-[80px] flex-none"
          style={{
            background: "#E2FFE2",
            boxShadow: "0px 2px 5.9px rgba(0, 0, 0, 0.05)",
            padding: "12px 20px 12px 16px",
          }}
        >
          <Image
            src="/assets/Vector.svg"
            width={20}
            height={20}
            alt="Picture of the author"
          />
          <span
            className="text-[#098309] font-normal leading-[22px]"
            style={{ fontSize: "18px" }}
          >
            Verified Analysis
          </span>
        </div>
      </div>
    </header>
  );
};
