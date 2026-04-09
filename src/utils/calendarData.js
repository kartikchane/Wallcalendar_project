// src/utils/calendarData.js

export const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export const DAYS_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// key: "month-day"  (1-indexed month)
export const HOLIDAYS = {
  "1-1":   "New Year's Day",
  "1-26":  "Republic Day",
  "3-17":  "Holi",
  "4-10":  "Good Friday",
  "4-14":  "Ambedkar Jayanti",
  "5-1":   "Labour Day",
  "8-15":  "Independence Day",
  "8-19":  "Raksha Bandhan",
  "10-2":  "Gandhi Jayanti",
  "10-20": "Dussehra",
  "11-1":  "Diwali",
  "11-5":  "Bhai Dooj",
  "12-25": "Christmas Day",
};

// Per-month visual theme
export const MONTH_THEMES = [
  { from: "#0f2027", via: "#203a43", to: "#2c5364", accent: "#4fc3f7", label: "Winter Peaks"    },
  { from: "#1a1a2e", via: "#16213e", to: "#0f3460", accent: "#e94560", label: "February Frost"  },
  { from: "#134e5e", via: "#71b280", to: "#134e5e", accent: "#a8e063", label: "Spring Bloom"    },
  { from: "#1a3a5c", via: "#2d6a9f", to: "#4a9fd4", accent: "#87ceeb", label: "Alpine Heights"  },
  { from: "#005c3b", via: "#007d52", to: "#00a86b", accent: "#c8f7c5", label: "Meadow Green"    },
  { from: "#b34700", via: "#e07b00", to: "#ffd200", accent: "#fff3cd", label: "Summer Gold"     },
  { from: "#7b1fa2", via: "#c2185b", to: "#ee0979", accent: "#ffd6e7", label: "Monsoon Fire"    },
  { from: "#0d47a1", via: "#1565c0", to: "#1e88e5", accent: "#bbdefb", label: "Ocean Tide"      },
  { from: "#6d4c41", via: "#8d6e63", to: "#a1887f", accent: "#efebe9", label: "Autumn Earth"    },
  { from: "#4a148c", via: "#7b1fa2", to: "#ab47bc", accent: "#f3e5f5", label: "October Dusk"    },
  { from: "#1b5e20", via: "#2e7d32", to: "#43a047", accent: "#c8e6c9", label: "November Mist"   },
  { from: "#0d1b2a", via: "#243b55", to: "#1b2838", accent: "#a8d8ea", label: "December Snow"   },
];

// ── Pure helpers ──────────────────────────────────────────────────────────────

/** Days in a month (0-indexed month) */
export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/** First weekday as Mon-based index (Mon=0 … Sun=6) */
export function getFirstDayOfWeek(year, month) {
  const dow = new Date(year, month, 1).getDay(); // Sun=0
  return dow === 0 ? 6 : dow - 1;
}

/** Stable string key for a Date */
export function dateKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

/** Holiday lookup key  e.g.  "4-10" */
export function holidayKey(month, day) {
  return `${month + 1}-${day}`;
}

/** Human-readable range string */
export function formatRange(start, end) {
  if (!start) return null;
  const opts     = { month: "short", day: "numeric" };
  const yearOpts = { ...opts, year: "numeric" };
  if (!end || start.toDateString() === end.toDateString()) {
    return start.toLocaleDateString("en-IN", yearOpts);
  }
  const days = Math.round((end - start) / 86_400_000) + 1;
  return `${start.toLocaleDateString("en-IN", opts)} – ${end.toLocaleDateString("en-IN", yearOpts)} (${days} day${days !== 1 ? "s" : ""})`;
}
