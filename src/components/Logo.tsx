export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="5th Industry logo"
    >
      {/* Pentagon shape */}
      <path
        d="M50 5L95 38L80 92H20L5 38L50 5Z"
        fill="#16ABA1"
      />
      {/* "5" */}
      <text
        x="28"
        y="74"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="56"
        fill="#ffffff"
        textAnchor="start"
      >
        5
      </text>
      {/* "th" */}
      <text
        x="62"
        y="50"
        fontFamily="sans-serif"
        fontWeight="400"
        fontSize="24"
        fill="#ffffff"
        textAnchor="start"
      >
        th
      </text>
    </svg>
  );
}
