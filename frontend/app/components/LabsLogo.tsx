interface LabsLogoProps {
  className?: string;
  isDark?: boolean;
  size?: "sm" | "md" | "lg";
}

const LabsLogo = ({
  className = "",
  isDark = false,
  size = "md",
}: LabsLogoProps) => {
  const sizeClasses = {
    sm: "w-16 h-8",
    md: "w-20 h-10",
    lg: "w-24 h-12",
  };

  const textColor = isDark ? "#000000" : "#ffffff";
  const accentColor = isDark ? "#4A772F" : "#ffffff";

  return (
    <svg
      className={`${sizeClasses[size]} ${className}`}
      viewBox="0 0 100 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle/pill shape */}
      <rect
        x="2"
        y="8"
        width="96"
        height="24"
        rx="12"
        fill={isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}
        stroke={accentColor}
        strokeWidth="1"
      />

      {/* L */}
      <path
        d="M12 14 L12 26 L18 26"
        stroke={textColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* A */}
      <path
        d="M24 26 L26 14 L28 26 M25 22 L27 22"
        stroke={textColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* B */}
      <path
        d="M34 14 L34 26 M34 14 L38 14 Q40 14 40 16 Q40 18 38 18 L34 18 M34 18 L39 18 Q41 18 41 21 Q41 24 39 24 L34 24"
        stroke={textColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* S */}
      <path
        d="M50 16 Q48 14 46 14 Q44 14 44 16 Q44 18 46 18 L48 18 Q50 18 50 20 Q50 22 48 22 L46 22 Q44 22 44 24"
        stroke={textColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Accent dot */}
      <circle cx="88" cy="20" r="3" fill={accentColor} />
    </svg>
  );
};

export default LabsLogo;
