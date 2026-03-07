interface Props {
  score: number;
  size?: number;
}

const getScoreColor = (score: number) => {
  if (score >= 85) return "var(--sleep-excellent)";
  if (score >= 70) return "var(--sleep-good)";
  if (score >= 50) return "var(--sleep-fair)";
  return "var(--sleep-poor)";
};

const SleepScoreRing = ({ score, size = 64 }: Props) => {
  const strokeWidth = size > 48 ? 5 : 3;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const color = `hsl(${getScoreColor(score)})`;

  return (
    <div className="sleep-score-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
        />
      </svg>
      <span
        className="absolute font-semibold"
        style={{ fontSize: size > 48 ? 18 : 12, color }}
      >
        {score}
      </span>
    </div>
  );
};

export default SleepScoreRing;
