"use client";

const SCORE_BREAKDOWN = [
  { label: "Emergency Funds", score: 0, max: 20, gradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 12.58%)" },
  { label: "Liquidity", score: 11, max: 20, gradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 42.44%, #FFBC70 53.97%, #FFBC70 60%)" },
  { label: "Investments", score: 20, max: 20, gradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 12.58%, #FFBC70 25.48%, #FFBC70 53.97%, #7EFF7E 65%, #7EFF7E 94.23%)" },
  { label: "Health Insurance", score: 20, max: 20, gradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 12.58%, #FFBC70 25.48%, #FFBC70 53.97%, #7EFF7E 65%, #7EFF7E 94.23%)" },
  { label: "Life Insurance", score: 7, max: 20, gradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 59.62%, #FFBC70 96.63%)" },
  { label: "Savings", score: 16, max: 20, gradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 21.63%, #FFBC70 33.17%, #FFBC70 62.02%, #7EFF7E 88.94%)" },
];

export const UserScore = () => {
  return (
    <div
      className="flex flex-col items-start p-6 gap-7 isolate w-full rounded-[20px]"
      style={{
        background: "#F8FAFC",
        boxShadow: "0px 0px 15px rgba(74, 144, 226, 0.5)",
        fontFamily: "var(--font-urbanist), 'Urbanist', sans-serif",
      }}
    >
      {/* Frame 97 - Main row: Gauge left, Financial info + Breakdown right */}
      <div className="flex flex-row justify-between items-center gap-6 w-full z-[2]">
        {/* Frame 112 - Score gauge */}
        <div className="relative w-[414px] h-[313px] flex-shrink-0">
          {/* Tooltip */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-[17px] z-10 flex flex-col items-center"
            style={{ boxShadow: "0px 8px 16px -2px rgba(27, 33, 44, 0.12)" }}
          >
            <div className="bg-white rounded-lg px-3 py-2">
              <p
                className="text-[#4B4B4B] font-normal text-sm leading-5"
                style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
              >
                You need <strong>+27</strong> points to reach a good score of{" "}
                <strong>70</strong>
              </p>
            </div>
            <div
              className="w-0 h-0 border-l-[7px] border-r-[7px] border-t-[10px] border-l-transparent border-r-transparent border-t-white -mt-px"
              style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.05))" }}
            />
          </div>

          {/* Gauge container */}
          <div className="absolute left-[7px] top-[52px] w-[398px] h-[221px] bg-white rounded-2xl flex items-center justify-center" style={{ boxShadow: "0px 0px 28px rgba(209, 230, 255, 0.6)" }}>
            <div className="relative w-[352px] h-[181px] flex items-center justify-center">
              {/* Semi-circle gauge - 43/100 = 43% of arc */}
              <svg className="absolute w-[295px] h-[148px]" viewBox="0 0 295 148" fill="none">
                {/* Background track */}
                <path
                  d="M 10 138 A 137.5 137.5 0 0 1 285 138"
                  stroke="#E8E8E8"
                  strokeWidth="20"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Progress arc - 43% */}
                <path
                  d="M 10 138 A 137.5 137.5 0 0 1 285 138"
                  stroke="#FF6A6A"
                  strokeWidth="20"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray="432"
                  strokeDashoffset="246"
                />
              </svg>
              {/* Score number */}
              <span
                className="relative z-10 font-bold text-[80px] leading-[97px]"
                style={{ color: "#FF6A6A", fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
              >
                43
              </span>
            </div>
          </div>

          {/* Current WealthUp Score label */}
          <p
            className="absolute left-[92px] top-[214px] w-[227px] text-center font-semibold text-[19px] leading-[23px] tracking-[0.05em]"
            style={{ color: "#294F7C" }}
          >
            Current WealthUp Score
          </p>

          {/* Better than 46% of peers */}
          <p
            className="absolute left-[121px] top-[292px] italic font-normal text-base leading-[19px]"
            style={{ color: "#48688E" }}
          >
            Better than 46% of peers
          </p>
        </div>

        {/* Frame 96 - Financial independence + Score breakdown */}
        <div className="flex flex-col justify-center items-start gap-8 flex-1 max-w-[746px]">
          {/* Financial independence age */}
          <div className="flex flex-col gap-3">
            <h3 className="font-normal text-xl leading-6 text-[#294F7C]">
              Financial independence age
            </h3>
            <div className="flex flex-row items-center relative">
              {/* Divider line between cards */}
              <div
                className="absolute left-[209px] top-[9px] w-px h-[114px] bg-[#DADADA] z-[2]"
                aria-hidden
              />
              {/* Current Trajectory */}
              <div
                className="flex flex-col justify-center items-center py-3 px-2 gap-2.5 w-[210px] h-[131px] rounded-l-lg"
                style={{
                  background: "#F9F9F9",
                  border: "1px solid #FFFFFF",
                  borderRight: "none",
                  boxShadow: "0px 0px 24px rgba(74, 144, 226, 0.25)",
                }}
              >
                <span className="font-semibold text-sm leading-[17px] tracking-[0.05em] text-center text-[#828282]">
                  Current Trajectory
                </span>
                <span className="font-bold text-[30px] leading-9 tracking-[0.05em] text-center text-[#616161]">
                  65
                </span>
                <span className="font-normal text-xs leading-[14px] tracking-[0.05em] text-center text-[#7C7C7C] w-[150px]">
                  Based on current savings you have
                </span>
              </div>

              {/* 27 years sooner badge */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-[47px] z-[3] flex items-center px-2 py-1 rounded-md"
                style={{
                  background: "#00BA00",
                  boxShadow: "-3.87px 5.24px 10.49px -1.31px rgba(27, 33, 44, 0.07)",
                }}
              >
                <span
                  className="font-bold text-[10px] leading-[13px] text-white"
                  style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
                >
                  27 years sooner!
                </span>
              </div>

              {/* Your Potential */}
              <div
                className="flex flex-col justify-center items-center py-3 px-2 gap-2.5 w-[210px] h-[125px] rounded-r-lg"
                style={{
                  background: "#EAF4FB",
                  border: "1px solid #FFFFFF",
                  boxShadow: "0px 0px 24px rgba(74, 144, 226, 0.25)",
                }}
              >
                <span className="font-semibold text-sm leading-[17px] tracking-[0.05em] text-center text-[#307ED9]">
                  Your Potential
                </span>
                <span className="font-bold text-[30px] leading-9 tracking-[0.05em] text-center text-[#294F7C]">
                  38
                </span>
                <span className="font-normal text-xs leading-[14px] tracking-[0.05em] text-center text-[#294F7C] w-[163px]">
                  By following our personalized roadmap
                </span>
              </div>
            </div>
          </div>

          {/* Your score breakdown */}
          <div className="flex flex-col gap-5 w-full">
            <h3 className="font-normal text-xl leading-6 text-[#294F7C]">
              Your score breakdown
            </h3>
            <div className="flex flex-col gap-5">
              {/* Row 1 */}
              <div className="flex flex-row flex-wrap items-center gap-5 pl-2">
                {SCORE_BREAKDOWN.slice(0, 3).map((item) => (
                  <ScoreBar key={item.label} {...item} />
                ))}
              </div>
              {/* Row 2 */}
              <div className="flex flex-row flex-wrap items-center gap-5 pl-2">
                {SCORE_BREAKDOWN.slice(3, 6).map((item) => (
                  <ScoreBar key={item.label} {...item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ScoreBar = ({
  label,
  score,
  max,
  gradient,
}: {
  label: string;
  score: number;
  max: number;
  gradient: string;
}) => {
  const widthPercent = max > 0 ? (score / max) * 100 : 0;
  return (
    <div className="flex flex-col gap-3 flex-1 min-w-[200px]">
      <div className="flex flex-row justify-between items-center">
        <span className="font-bold text-base leading-[19px] text-[#294F7C]">
          {label}
        </span>
        <span className="font-light text-sm leading-[17px] text-[#294F7C]">
          {score} / {max}
        </span>
      </div>
      <div className="relative h-4 rounded-[30px] overflow-hidden">
        <div
          className="absolute inset-0 rounded-[30px] opacity-80"
          style={{
            background: "#F7F7F7",
            boxShadow: "inset 0px 0px 4px rgba(0, 0, 0, 0.08)",
          }}
        />
        <div
          className="absolute left-0 top-0 h-full rounded-[30px]"
          style={{
            width: `${widthPercent}%`,
            background: gradient,
          }}
        />
      </div>
    </div>
  );
};
