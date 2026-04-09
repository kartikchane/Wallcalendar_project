// src/components/NotesPanel.jsx
import { useState } from "react";
import { formatRange } from "@/utils/calendarData";

export default function NotesPanel({
  theme, startDate, endDate,
  notes, onSave, onDelete,
}) {
  const [text, setText] = useState("");
  const rangeLabel = formatRange(startDate, endDate);

  const handleSave = () => {
    if (!text.trim()) return;
    onSave({ text: text.trim(), rangeLabel: rangeLabel ?? "General", startDate, endDate });
    setText("");
  };

  return (
    <div
      className="notes-panel flex flex-col gap-4 p-5"
      style={{ borderLeft: "1px solid #e5e7eb" }}
    >
      {/* Header */}
      <h3 className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
        Notes
      </h3>

      {/* Range pill */}
      <div
        className="rounded-xl px-3 py-2 text-sm leading-snug"
        style={{ background: `${theme.via}18`, borderLeft: `3px solid ${theme.via}` }}
      >
        {startDate ? (
          <>
            <p className="font-semibold text-[13px] text-gray-800">{rangeLabel}</p>
            {!endDate && (
              <p className="text-[11px] mt-0.5 text-gray-400">
                Click another day to set end date
              </p>
            )}
          </>
        ) : (
          <p className="text-[12px] text-gray-400">Click a day to start selecting</p>
        )}
      </div>

      {/* Textarea */}
      <textarea
        className="notes-textarea w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] resize-none"
        style={{
          minHeight: 110,
          fontFamily: "inherit",
          lineHeight: 1.6,
          "--theme-via": theme.via,
        }}
        placeholder="Write a note… (Ctrl+Enter to save)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") handleSave(); }}
      />

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          className="flex-1 rounded-xl text-[13px] font-medium py-2 text-white transition-opacity hover:opacity-80 active:scale-[0.97]"
          style={{ background: theme.from }}
          onClick={handleSave}
        >
          Save note
        </button>
        <button
          className="rounded-xl text-[12px] px-4 py-2 border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
          onClick={() => setText("")}
        >
          Clear
        </button>
      </div>

      {/* Saved notes */}
      {notes.length > 0 && (
        <div className="notes-list flex flex-col gap-2 overflow-y-auto" style={{ maxHeight: 200 }}>
          {notes.map((note) => (
            <div
              key={note.id}
              className="rounded-xl px-3 py-2.5 flex flex-col gap-1"
              style={{ background: `${theme.via}12`, borderLeft: `3px solid ${theme.via}` }}
            >
              <p className="text-[13px] leading-snug text-gray-800">{note.text}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-400">{note.rangeLabel}</span>
                <button
                  className="text-[11px] text-gray-300 hover:text-red-400 transition-colors"
                  onClick={() => onDelete(note.id)}
                  aria-label="Delete note"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
