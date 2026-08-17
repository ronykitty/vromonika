const WAYPOINTS = [
  { x: 60, y: 210, label: "সিলেট", sub: "চা বাগান" },
  { x: 175, y: 110, label: "সাজেক", sub: "মেঘের রাজ্য" },
  { x: 300, y: 190, label: "সুন্দরবন", sub: "ম্যানগ্রোভ" },
  { x: 400, y: 90, label: "সেন্ট মার্টিন", sub: "প্রবাল দ্বীপ" },
  { x: 500, y: 200, label: "কক্সবাজার", sub: "সমুদ্র সৈকত" },
];

const path = WAYPOINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

export function RouteMap() {
  return (
    <svg
      viewBox="0 0 560 260"
      className="w-full max-w-xl"
      role="img"
      aria-label="বাংলাদেশ জুড়ে একটি চিত্রিত ভ্রমণ পথ — সিলেট থেকে কক্সবাজার পর্যন্ত"
    >
      <path
        d={path}
        fill="none"
        stroke="#78BA97"
        strokeWidth="3"
        strokeDasharray="1 14"
        strokeLinecap="round"
      />
      {WAYPOINTS.map((p, i) => (
        <g key={p.label} className="animate-fade-up" style={{ animationDelay: `${i * 120}ms` }}>
          <circle
            cx={p.x}
            cy={p.y}
            r={i === WAYPOINTS.length - 1 ? 9 : 7}
            fill={i === WAYPOINTS.length - 1 ? "#F59E0B" : "#176B4D"}
            stroke="white"
            strokeWidth="3"
          />
          <text
            x={p.x}
            y={p.y - 18}
            textAnchor="middle"
            className="fill-forest-800 font-display font-semibold"
            style={{ fontSize: 14 }}
          >
            {p.label}
          </text>
          <text
            x={p.x}
            y={p.y + 26}
            textAnchor="middle"
            className="fill-forest-700/60 font-body"
            style={{ fontSize: 10.5 }}
          >
            {p.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}
