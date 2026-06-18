import { StyledStatBar } from "./styledStatbar.js";

export default function StatBar({ label, value, max = 255 }) {
  const pct = Math.round((value / max) * 100);

  return (
    <StyledStatBar>
      <span className="stat-label">{label}</span>

      <span className="stat-value">{value}</span>

      <div className="stat-bar">
        <div
          className="stat-bar-fill"
          style={{
            width: `${pct}%`,
          }}
        />
      </div>
    </StyledStatBar>
  );
}
