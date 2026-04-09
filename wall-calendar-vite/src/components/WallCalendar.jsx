// src/components/WallCalendar.jsx
import { useState, useRef, useCallback } from "react";
import { MONTHS, MONTH_THEMES } from "@/utils/calendarData";
import { useDateRange } from "@/hooks/useDateRange";
import { useNotes } from "@/hooks/useNotes";
import HeroImage from "./HeroImage";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";

const TODAY = new Date();

export default function WallCalendar() {
  const [year,  setYear]  = useState(TODAY.getFullYear());
  const [month, setMonth] = useState(TODAY.getMonth());
  const [flipping, setFlipping] = useState(false);
  const timerRef = useRef(null);

  const theme = MONTH_THEMES[month];

  const {
    startDate, endDate,
    setHoverDate, handleDayClick, clearRange,
    isStart, isEnd, isInRange,
  } = useDateRange();

  const { notes, addNote, deleteNote } = useNotes();

  // ── Month navigation with flip animation ─────────────────────────────────
  const navigate = useCallback((dir) => {
    if (flipping) return;
    setFlipping(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (dir === "prev") {
        setMonth((m) => { if (m === 0) { setYear((y) => y - 1); return 11; } return m - 1; });
      } else {
        setMonth((m) => { if (m === 11) { setYear((y) => y + 1); return 0; } return m + 1; });
      }
      setFlipping(false);
    }, 340);
  }, [flipping]);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6"
      style={{ background: "#f4f4f0" }}
    >
      <div
        className="w-full rounded-2xl overflow-hidden flip-container"
        style={{
          maxWidth: 920,
          background: "#fff",
          border: "0.5px solid rgba(0,0,0,0.08)",
          boxShadow: "0 12px 48px rgba(0,0,0,0.10)",
        }}
      >
        {/* ── Hero ──────────────────────────────────────────────────── */}
        <div
          className={`relative overflow-hidden cal-hero ${flipping ? "flip-exit" : "flip-enter"}`}
          style={{ height: 220 }}
        >
          <HeroImage theme={theme} />

          {/* Month / year overlay */}
          <div className="absolute bottom-5 right-6 text-right pointer-events-none">
            <p
              className="text-[11px] tracking-[3px] uppercase mb-1"
              style={{ color: theme.accent }}
            >
              {year}
            </p>
            <h1
              className="hero-month-title font-bold uppercase tracking-[2px] leading-none"
              style={{
                fontSize: 30,
                color: "#fff",
                textShadow: "0 2px 16px rgba(0,0,0,0.55)",
              }}
            >
              {MONTHS[month]}
            </h1>
            <p
              className="text-[10px] mt-1 tracking-wide uppercase"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              {theme.label}
            </p>
          </div>
        </div>

        {/* ── Month banner + nav ─────────────────────────────────────── */}
        <div
          className="flex items-center justify-between px-6 py-3"
          style={{ background: theme.from }}
        >
          <NavBtn onClick={() => navigate("prev")}>&#8249;</NavBtn>

          <div className="text-center">
            <p className="text-[11px] tracking-[3px] uppercase" style={{ color: theme.accent }}>
              {year}
            </p>
            <h2
              className="text-2xl font-semibold uppercase tracking-[2px] text-white"
              style={{ lineHeight: 1.1 }}
            >
              {MONTHS[month]}
            </h2>
          </div>

          <NavBtn onClick={() => navigate("next")}>&#8250;</NavBtn>
        </div>

        {/* ── Calendar body ─────────────────────────────────────────── */}
        <div
          className={`cal-body ${flipping ? "flip-exit" : "flip-enter"}`}
          style={{ display: "grid", gridTemplateColumns: "1fr 260px" }}
        >
          <CalendarGrid
            year={year}
            month={month}
            theme={theme}
            today={TODAY}
            isStart={isStart}
            isEnd={isEnd}
            isInRange={isInRange}
            onDayClick={handleDayClick}
            onDayHover={(date) => !endDate && startDate && setHoverDate(date)}
            onMouseLeave={() => setHoverDate(null)}
          />

          <NotesPanel
            theme={theme}
            startDate={startDate}
            endDate={endDate}
            notes={notes}
            onSave={addNote}
            onDelete={deleteNote}
          />
        </div>

        {/* ── Legend ────────────────────────────────────────────────── */}
        <div
          className="flex flex-wrap items-center gap-4 px-5 py-3"
          style={{ borderTop: "1px solid #f3f4f6" }}
        >
          <LegendItem color={theme.from}         label="Start / End" />
          <LegendItem color={`${theme.via}55`}   label="In range" border={theme.via} />
          <LegendItem color={theme.via}           label="Today" />
          <LegendItem color="#ef4444"             label="Holiday" />
          <span className="ml-auto text-[10px] text-gray-300 hidden sm:block">
            Ctrl+Enter to save note
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Small internal components ─────────────────────────────────────────────────

function NavBtn({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 36, height: 36,
        background: "rgba(255,255,255,0.12)",
        border: "0.5px solid rgba(255,255,255,0.25)",
        borderRadius: 10,
        color: "#fff",
        fontSize: 20,
        cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "background 0.15s",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.25)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
    >
      {children}
    </button>
  );
}

function LegendItem({ color, label, border }) {
  return (
    <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
      <span
        className="rounded-full flex-shrink-0"
        style={{
          width: 10, height: 10,
          background: color,
          border: border ? `1.5px solid ${border}` : "none",
        }}
      />
      {label}
    </div>
  );
}
