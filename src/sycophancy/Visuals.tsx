import React, { type CSSProperties, type ReactNode } from "react";
import { TheDot } from "../dots/kit";
import { box, progress, type Word } from "../models/Editorial";
import { usePricingBeat } from "../pricing/Visuals";
import { C } from "../shorts/dots/theme";

/** Same cue lookup as Pricing, but a phrase that is not in the narration is an error. */
export function useBeat(words: Word[]) {
  const { t, at: find, end } = usePricingBeat(words);
  function at(phrase: string) {
    const start = find(phrase, -1);
    if (start < 0) throw new Error(`Missing narration cue: ${phrase}`);
    return start;
  }
  return { t, at, end };
}

/** Drops from oversized to actual size, like a rubber stamp. */
export function Slam({ t, at, children, rotate = -2, from = 1.5, style }: {
  t: number; at: number; children: ReactNode; rotate?: number; from?: number; style?: CSSProperties;
}) {
  if (t < at) return null;
  const p = progress(t, at, .24);
  return (
    <div style={{ opacity: Math.min(1, p * 3), scale: `${from + (1 - from) * p}`, rotate: `${rotate}deg`, ...style }}>
      {children}
    </div>
  );
}

export function Thumb({ size = 100, down = false, fill = C.red }: { size?: number; down?: boolean; fill?: string }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 100 100" fill={fill} stroke={C.ink} strokeWidth="5"
      strokeLinejoin="round" style={{ display: "block", transform: down ? "scaleY(-1)" : undefined }}
    >
      <path d="M26 46 43 13Q58 9 56 26L52 41H84Q95 44 92 55L84 82Q82 89 74 89H26Z" />
      <path d="M58 57h32M57 72h29" strokeWidth="3.5" />
      <rect x="6" y="42" width="20" height="50" rx="3" fill={C.paper} />
    </svg>
  );
}

/** The chatbot: an ink tile, so it never reads as TheDot (the person asking). */
export function AiFace({ size = 64, mood = "smile" }: { size?: number; mood?: "smile" | "straight" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: "block", flexShrink: 0, overflow: "visible" }}>
      <rect x="2" y="2" width="60" height="60" rx="15" fill={C.ink} />
      <circle cx="21" cy="26" r="5" fill={C.paper} />
      <circle cx="43" cy="26" r="5" fill={C.paper} />
      <path
        d={mood === "smile" ? "M16 38Q32 58 48 38Z" : "M20 44H44"}
        fill={mood === "smile" ? C.paper : "none"} stroke={C.paper} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}

export function DotFace({ size = 64 }: { size?: number }) {
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <TheDot x={size / 2} y={size / 2} r={size / 2 - 2} />
    </div>
  );
}

/** One chat message with its sender's face: TheDot on the right, the AI on the left. */
export function Message({ from, top, size = 38, t, at, children }: {
  from: "dot" | "ai"; top: number; size?: number; t: number; at: number; children: ReactNode;
}) {
  const p = progress(t, at, .3);
  const mine = from === "dot";
  return (
    <div style={{
      ...box(0, top), right: 0, padding: "0 28px", display: "flex", gap: 18, alignItems: "center",
      flexDirection: mine ? "row-reverse" : "row", opacity: p, translate: `0 ${24 * (1 - p)}px`,
    }}>
      {mine ? <DotFace /> : <AiFace mood="straight" />}
      <div style={{
        background: mine ? C.sand : C.paper, border: "3px solid #141414", fontWeight: 700, fontSize: size, lineHeight: 1.15,
        borderRadius: mine ? "22px 22px 4px 22px" : "22px 22px 22px 4px", padding: "16px 24px",
      }}>
        {children}
      </div>
    </div>
  );
}

export const hotBubble: CSSProperties = {
  background: C.red, border: "4px solid #141414", boxShadow: "8px 8px 0 #141414", borderRadius: "34px 34px 34px 6px",
  color: C.ink, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.05, boxSizing: "border-box",
};

/** Text that gets a vermilion line drawn through it. */
export function CrossedOut({ p, children }: { p: number; children: ReactNode }) {
  return (
    <span style={{ position: "relative", display: "inline-block", opacity: 1 - .4 * p }}>
      {children}
      <span style={{ ...box(-6, 0), top: "46%", height: 6, width: `calc(${p * 100}% + ${12 * p}px)`, background: C.red }} />
    </span>
  );
}
