// src/components/CalendarGrid.jsx
import {
  DAYS_SHORT, HOLIDAYS,
  getDaysInMonth, getFirstDayOfWeek, holidayKey,
} from "@/utils/calendarData";

export default function CalendarGrid({
  year, month, theme, today,
  isStart, isEnd, isInRange,
  onDayClick, onDayHover, onMouseLeave,
}) {
  const totalDays = getDaysInMonth(year, month);
  const firstDow  = getFirstDayOfWeek(year, month);

  const cells = [
    ...Array(firstDow).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  return (
    <div className="p-5 select-none">

      {/* Day-of-week header */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS_SHORT.map((d, i) => (
          <div
            key={d}
            className="text-center text-[11px] font-semibold uppercase tracking-wide pb-2"
            style={{ color: i >= 5 ? "#e07b00" : "#9ca3af" }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-[3px]">
        {cells.map((day, idx) => {
          if (!day) return <div key={`e-${idx}`} />;

          const date      = new Date(year, month, day);
          const start     = isStart(date);
          const end       = isEnd(date);
          const inRange   = isInRange(date);
          const itIsToday = date.toDateString() === today.toDateString();
          const holiday   = HOLIDAYS[holidayKey(month, day)];
          const colIdx    = (firstDow + day - 1) % 7;
          const isWeekend = colIdx >= 5;

          // ── Visual state ───────────────────────────────────────────
          let bg     = "transparent";
          let radius = "8px";
          let color  = isWeekend ? "#e07b00"
                     : itIsToday && !start && !end ? theme.via
                     : "#111827";
          let fw = itIsToday && !start && !end ? "700" : "400";

          if (start && end) {
            bg = theme.from; color = "#fff"; fw = "600";
          } else if (start) {
            bg = theme.from; color = "#fff"; fw = "600";
            radius = "8px 0 0 8px";
          } else if (end) {
            bg = theme.from; color = "#fff"; fw = "600";
            radius = "0 8px 8px 0";
          } else if (inRange) {
            bg = `${theme.via}28`; color = theme.via; radius = "0";
          }

          return (
            <div
              key={day}
              className={`day-cell relative flex items-center justify-center text-[13px] h-[38px] ${inRange || start || end ? "is-selected" : ""}`}
              style={{ background: bg, borderRadius: radius, color, fontWeight: fw }}
              title={holiday ?? ""}
              onClick={() => onDayClick(date)}
              onMouseEnter={() => onDayHover(date)}
              onMouseLeave={onMouseLeave}
            >
              {day}

              {/* Today dot */}
              {itIsToday && !start && !end && (
                <span
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full"
                  style={{ width: 4, height: 4, background: theme.via }}
                />
              )}

              {/* Holiday dot */}
              {holiday && (
                <span
                  className="absolute top-1 right-1 rounded-full bg-red-500"
                  style={{ width: 5, height: 5 }}
                  title={holiday}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
