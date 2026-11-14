import React from "react";

interface ToothLogoProps {
  className?: string;
  size?: number;
  variant?: "gold" | "navy" | "white" | "dual";
}

export const ToothLogo: React.FC<ToothLogoProps> = ({
  className = "",
  size = 40,
  variant = "dual",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Satyabhama Dental Clinic Logo"
    >
      {/* Outer elegant clinical shield or circular crest */}
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C7A66A" />
          <stop offset="50%" stopColor="#E3CFA8" />
          <stop offset="100%" stopColor="#A38247" />
        </linearGradient>
        <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#174A78" />
          <stop offset="100%" stopColor="#10243A" />
        </linearGradient>
      </defs>

      {/* Styled tooth outline matching the clinic's authentic gold & blue sign crest */}
      <path
        d="M26 30C26 21 34 16 43 18C47 18.9 49 22 50 22C51 22 53 18.9 57 18C66 16 74 21 74 30C74 41 71 52 68 64C66.5 70 64 82 59 84C55 85.5 53 78 51.5 73C50.8 70.5 49.2 70.5 48.5 73C47 78 45 85.5 41 84C36 82 33.5 70 32 64C29 52 26 41 26 30Z"
        stroke={variant === "gold" ? "url(#goldGrad)" : variant === "white" ? "#FFFFFF" : "#174A78"}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle interior crown luster sweep */}
      <path
        d="M36 29C42 26 58 26 64 29"
        stroke={variant === "white" ? "rgba(255,255,255,0.7)" : "url(#goldGrad)"}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Dynamic smile swoosh accent */}
      <path
        d="M33 46C42 56 58 56 67 46"
        stroke={variant === "white" ? "#FFFFFF" : "url(#goldGrad)"}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Little sparkle star */}
      <path
        d="M68 20L70 23L73 24L70 25L68 28L66 25L63 24L66 23L68 20Z"
        fill="url(#goldGrad)"
      />
    </svg>
  );
};
