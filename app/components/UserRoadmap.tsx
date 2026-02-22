"use client";

import { useState } from "react";
import Image from 'next/image'


const AMOUNT_OPTIONS = ["₹500", "₹1,000", "₹5,000", "₹6,000"] as const;

export const UserRoadmap = () => {
  const [selectedAmount, setSelectedAmount] = useState<string>("₹500");
  const [customAmount, setCustomAmount] = useState("");
  const displayAmount = customAmount ? `₹${customAmount}` : selectedAmount;

  return (
    <div
      className="flex flex-col items-start p-6 gap-7 w-full rounded-[20px]"
      style={{
        background: "#F8FAFC",
        boxShadow: "0px 0px 15px rgba(74, 144, 226, 0.5)",
        fontFamily: "var(--font-urbanist), 'Urbanist', sans-serif",
      }}
    >
      {/* Frame 108 - Title */}
      <h2
        className="font-normal text-2xl leading-[29px] text-[#294F7C]"
        style={{ fontFamily: "var(--font-urbanist), 'Urbanist', sans-serif" }}
      >
        Your personalized roadmap to 70+ WealthUp score
      </h2>

      {/* Frame 111 - Step cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 w-full">
        {/* Step 1: Critical - Active */}
        <div
          className="flex flex-col items-start p-4 gap-5 w-[405px] min-h-[397px] rounded-[20px] flex-none"
          style={{
            background: "#FFFFFF",
            border: "1px solid #294F7C",
            boxShadow: "0px 0px 12px rgba(41, 79, 124, 0.15)",
          }}
        >
          <div className="flex flex-col gap-3 w-full">
            <span
              className="font-semibold text-xs leading-[14px] tracking-[0.05em]"
              style={{ color: "#FF0000" }}
            >
              Step 1: Critical
            </span>
            <div className="flex flex-col gap-1">
              <h3
                className="font-semibold text-lg leading-[22px]"
                style={{
                  color: "#374E6A",
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                Build your safety net (Emergency fund)
              </h3>
              <p
                className="font-normal text-xs leading-[17px]"
                style={{
                  color: "#374E6A",
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                Ankit, avoid a potential 2-year setback. Build your emergency
                fund to be risk-free within the next 6 months.
              </p>
            </div>

            {/* I can commit to saving */}
            <div className="flex flex-row justify-center items-end gap-2">
              <span
                className="font-semibold text-sm leading-[17px] text-center"
                style={{ color: "#374E6A" }}
              >
                I can commit to saving
              </span>
              <div
                className="px-1.5 py-0.5 rounded"
                style={{ background: "rgba(210, 227, 247, 0.5)" }}
              >
                <span
                  className="font-semibold text-sm leading-[17px] text-center"
                  style={{ color: "#294F7C" }}
                >
                  {displayAmount}
                </span>
              </div>
              <span
                className="font-semibold text-sm leading-[17px] text-center"
                style={{ color: "#374E6A" }}
              >
                monthly
              </span>
            </div>

            {/* Amount buttons */}
            <div className="flex flex-row items-start gap-2 flex-wrap">
              {AMOUNT_OPTIONS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount("");
                  }}
                  className="px-3 py-1.5 rounded border min-h-[26px]"
                  style={{
                    background:
                      !customAmount && selectedAmount === amount
                        ? "#E6F2FF"
                        : "transparent",
                    borderColor:
                      !customAmount && selectedAmount === amount
                        ? "#294F7C"
                        : "#D9D9D9",
                  }}
                >
                  <span
                    className="font-semibold text-xs leading-[14px] text-center"
                    style={{
                      color:
                        !customAmount && selectedAmount === amount
                          ? "#363636"
                          : "#585858",
                    }}
                  >
                    {amount}
                  </span>
                </button>
              ))}
              <div className="relative border-b border-[#294F7C] w-[87px] min-h-[21px]">
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 font-semibold text-xs text-[#585858]"
                  aria-hidden
                >
                  ₹
                </span>
                <input
                  type="text"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    setCustomAmount(val);
                  }}
                  className="absolute inset-0 w-full bg-transparent text-xs pl-4 pr-2 placeholder:text-[#818181] focus:outline-none"
                  style={{
                    fontFamily: "var(--font-urbanist), 'Urbanist', sans-serif",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Recommended Funds */}
          <div className="flex flex-col gap-3 w-full">
            <span
              className="font-semibold text-sm leading-[17px] text-center"
              style={{ color: "#374E6A" }}
            >
              Recommended Funds (Top performers)
            </span>
            <div className="flex flex-row gap-2">
              <div
                className="flex flex-row items-start p-2 gap-2.5 flex-1 rounded border min-h-[46px]"
                style={{ borderColor: "#D9D9D9" }}
              >
              
                  <Image src="/assets/hdfc.svg"    width={34}
      height={24}
      alt="Picture of hdfc bank" />   
                <div className="flex flex-col justify-center gap-1">
                  <span className="font-semibold text-xs leading-[14px] text-center text-[#363636]">
                    HDFC Mid-Cap Fund
                  </span>
                  <span
                    className="font-medium text-[10px] leading-3 text-center"
                    style={{ color: "#00BA00" }}
                  >
                    26.6% (3Y)
                  </span>
                </div>
              </div>
              <div
                className="flex flex-row items-start p-2 gap-2.5 flex-1 rounded flex-1 relative"
                style={{
                  background: "#E6F2FF",
                  border: "1px solid #294F7C",
                }}
              >
            <Image src="/assets/bandhan.svg"    width={34}
      height={24}
      alt="Picture of bandhan bank" />   
                <div className="flex flex-col justify-center gap-1">
                  <span className="font-semibold text-xs leading-[14px] text-center text-[#363636]">
                    Bandhan Small Ca...
                  </span>
                  <span
                    className="font-medium text-[10px] leading-3 text-center"
                    style={{ color: "#00BA00" }}
                  >
                    32% (3Y)
                  </span>
                </div>
                <button
                  className="absolute right-[-12px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(248, 250, 252, 0.2)",
                    boxShadow: "0px 0px 15px rgba(74, 144, 226, 0.5)",
                  }}
                  aria-label="View more"
                >
                  <svg
                    width="8"
                    height="14"
                    viewBox="0 0 8 14"
                    fill="none"
                    className="text-[#294F7C]"
                  >
                    <path
                      d="M1 1L7 7L1 13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col items-center gap-4 w-full">
            <button
              className="flex flex-row justify-center items-center gap-2.5 py-3 px-6 w-full rounded-[90px]"
              style={{
                background: "linear-gradient(90deg, #294F7C 0%, #4B90E2 100%)",
              }}
            >
              <span
                className="font-semibold text-base leading-[19px] text-white"
                style={{
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                Start Investing Today
              </span>
              <span
                className="px-3 py-1.5 rounded-[60px] font-semibold text-sm leading-[17px]"
                style={{
                  background: "#F8FAFC",
                  border: "0.5px solid #00BA00",
                  color: "#00BA00",
                }}
              >
                +20 pts
              </span>
            </button>
            <div className="flex flex-row justify-center items-center gap-1">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="text-[#294F7C]"
              >
                <path
                  d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-bold text-sm leading-[17px]"
                style={{
                  color: "#294F7C",
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                Express setup: Complete in under 3 minutes
              </span>
            </div>
          </div>
        </div>

        {/* Step 2: Locked */}
        <RoadmapStepCard
          step={2}
          title="Optimize investments"
          description="Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile."
          buttonText="Begin Investing"
          points="+12 pts"
          locked
        />

        {/* Step 3: Locked */}
        <RoadmapStepCard
          step={3}
          title="Maximize growth"
          description="Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles."
          buttonText="Analyse your Mutual Funds"
          points="+8 pts"
          locked
        />
      </div>
    </div>
  );
};

const RoadmapStepCard = ({
  step,
  title,
  description,
  buttonText,
  points,
  locked,
}: {
  step: number;
  title: string;
  description: string;
  buttonText: string;
  points: string;
  locked: boolean;
}) => (
  <div
    className="flex flex-col items-start p-4 gap-5 w-full max-w-[405px] min-h-[397px] rounded-[20px]"
    style={{
      background: "#F6F6F6",
      border: "1px solid #DDDDDD",
    }}
  >
    <div className="flex flex-col gap-3 w-full">
      <span
        className="font-medium text-xs leading-[14px] tracking-[0.05em]"
        style={{ color: "#696969" }}
      >
        Step {step}
      </span>
      <div className="flex flex-col gap-1">
        <h3
          className="font-semibold text-lg leading-[22px]"
          style={{
            color: "#294F7C",
            fontFamily: "var(--font-inter), 'Inter', sans-serif",
          }}
        >
          {title}
        </h3>
        <p
          className="font-normal text-xs leading-[17px]"
          style={{
            color: "#374E6A",
            fontFamily: "var(--font-inter), 'Inter', sans-serif",
          }}
        >
          {description}
        </p>
      </div>
    </div>

    <div className="flex flex-col items-center gap-4 w-full mt-auto">
      <button
        disabled
        className="flex flex-row justify-center items-center gap-2.5 py-3 px-6 w-full rounded-[90px] opacity-50 cursor-not-allowed"
        style={{
          background: "linear-gradient(90deg, #294F7C 0%, #4B90E2 100%)",
        }}
      >
        <span
          className="font-semibold text-sm leading-[17px] text-white"
          style={{
            fontFamily: "var(--font-inter), 'Inter', sans-serif",
          }}
        >
          {buttonText}
        </span>
        <span
          className="px-3 py-1.5 rounded-[60px] font-semibold text-sm leading-[17px]"
          style={{
            background: "#F8FAFC",
            border: "0.5px solid #00BA00",
            color: "#00BA00",
          }}
        >
          {points}
        </span>
      </button>
      <div className="flex flex-row justify-center items-center gap-1">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[#8F8F8F]"
        >
          <path
            d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
            fill="currentColor"
          />
        </svg>
        <span
          className="font-normal text-sm leading-[17px]"
          style={{
            color: "#4C4C4C",
            fontFamily: "var(--font-inter), 'Inter', sans-serif",
          }}
        >
          Complete step 1 (critical) to unlock
        </span>
      </div>
    </div>
  </div>
);
