import React, { useMemo, type CSSProperties, type ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { box, mono, panel, progress, type Word } from "../models/Editorial";
import { CloudWindow } from "../shorts/dots/kit";
import { C } from "../shorts/dots/theme";

const cueTokens = (text: string) => text.toLowerCase().replace(/['’]/g, "").match(/[a-z0-9]+/g) ?? [];

export function usePricingBeat(words: Word[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tokens = useMemo(() => words.flatMap(([word, start]) =>
    cueTokens(word).map((token) => ({ token, start })),
  ), [words]);
  const end = words[words.length - 1]?.[2] ?? 0;
  function at(phrase: string, fallback: number) {
    const needle = cueTokens(phrase);
    const match = tokens.find((_, index) =>
      needle.every((token, offset) => tokens[index + offset]?.token === token),
    );
    return match?.start ?? Math.min(fallback, end);
  }
  return { t: frame / fps, at, end };
}

export const inkLabel: CSSProperties = { ...mono, fontSize: 24, fontWeight: 700 };
export const officePaper = "#fffdf6";

export function Plate({ x, y, w, h, children, style }: {
  x: number; y: number; w: number; h?: number; children: ReactNode; style?: CSSProperties;
}) {
  return <div style={{ ...box(x, y, w), ...panel, height: h, ...style }}>{children}</div>;
}

export function Label({ children, color = C.ink, background = C.sand, size = 23 }: {
  children: ReactNode; color?: string; background?: string; size?: number;
}) {
  return (
    <span style={{
      ...inkLabel, display: "inline-block", fontSize: size, color, background,
      border: "2px solid #141414", padding: "6px 12px", lineHeight: 1.15,
    }}>
      {children}
    </span>
  );
}

export function Reveal({ t, at, children, from = 28, duration = .45 }: {
  t: number; at: number; children: ReactNode; from?: number; duration?: number;
}) {
  const p = progress(t, at, duration);
  return (
    <div style={{
      position: "absolute", inset: 0, opacity: p,
      translate: `0 ${from * (1 - p)}px`, pointerEvents: "none",
    }}>
      {children}
    </div>
  );
}

export function ChatWindow({ x, y, w, h, name, children, scale = 1 }: {
  x: number; y: number; w: number; h: number; name: string; children: ReactNode; scale?: number;
}) {
  return (
    <CloudWindow rect={{ cx: x + w / 2, cy: y + h / 2, w, h }} url={name} scale={scale}>
      <div style={{ position: "absolute", inset: 0, background: officePaper }}>{children}</div>
    </CloudWindow>
  );
}

export function Pdf({ width = 145 }: { width?: number }) {
  return (
    <div style={{
      ...panel, width, height: width * 1.17, position: "relative", padding: width * .13,
      display: "grid", alignContent: "end", gap: width * .08, background: C.paper,
    }}>
      <div style={{
        position: "absolute", right: -3, top: -3, width: width * .24, height: width * .24,
        border: "3px solid", background: C.sand,
      }} />
      {[.65, .9, .78].map((fraction) => (
        <div key={fraction} style={{ background: C.ink, width: `${fraction * 100}%`, height: 3 }} />
      ))}
      <div style={{
        ...inkLabel, color: C.ink, fontSize: width * .19, background: C.red,
        textAlign: "center", padding: "2px 4px", marginTop: width * .05,
      }}>
        PDF
      </div>
    </div>
  );
}

const messageWidths = [64, 76, 46, 69, 85, 52, 75, 47, 69, 87, 65, 80, 45, 69, 44, 87, 74, 50, 69, 56];

export function Thread({ count, scanned, active, withPdf = false, rowHeight = 25 }: {
  count: number; scanned: number; active: boolean; withPdf?: boolean; rowHeight?: number;
}) {
  const done = scanned * count;
  return (
    <div style={{ position: "relative", height: count * rowHeight }}>
      {messageWidths.slice(0, count).map((width, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 12, height: rowHeight,
          opacity: i < done ? 1 : .68,
        }}>
          <span style={{ ...inkLabel, width: 47, fontSize: 16 }}>
            #{String(i + 1).padStart(2, "0")}
          </span>
          <div style={{
            width: `${width}%`, maxWidth: "calc(100% - 60px)", height: rowHeight - 6,
            border: "1.5px solid #141414", borderRadius: i % 2 ? "11px 11px 2px 11px" : "11px 11px 11px 2px",
            background: i < done ? "#ffb19f" : i % 2 ? C.sand : C.paper, display: "flex",
            alignItems: "center", padding: "0 10px", boxSizing: "border-box", gap: 8,
          }}>
            {withPdf && i === 3 ? <span style={{ ...inkLabel, fontSize: 14 }}>50-PAGE PDF</span> : (
              <>
                <span style={{ height: 3, width: "48%", background: C.ink, opacity: .46 }} />
                <span style={{ height: 3, width: "15%", background: C.ink, opacity: .26 }} />
              </>
            )}
          </div>
        </div>
      ))}
      {active && (
        <div style={{
          position: "absolute", left: 0, right: 0, top: Math.min(done * rowHeight, count * rowHeight - 3),
          height: 4, background: C.red, boxShadow: "0 0 14px 4px #ff4d2d80",
        }} />
      )}
    </div>
  );
}
