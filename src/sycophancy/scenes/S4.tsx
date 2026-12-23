import React, { type ReactNode } from "react";
import { Foley, Stage, box, progress, type SceneProps } from "../../models/Editorial";
import { Label, Plate, inkLabel } from "../../pricing/Visuals";
import { C } from "../../shorts/dots/theme";
import { AiFace, CrossedOut, Slam, useBeat } from "../Visuals";

function Fix({ n, t, at, title, children }: { n: number; t: number; at: number; title: string; children: ReactNode }) {
  return (
    <div style={{ ...box(100 + (n - 1) * 586, 310, 546), height: 640 }}>
      <Slam t={t} at={at} rotate={0} from={1.12} style={{ height: "100%" }}>
        <Plate x={0} y={0} w={546} h={640}>
          <div style={{ height: 116, background: C.ink, color: C.paper, display: "flex", alignItems: "center", gap: 22, padding: "0 26px", ...inkLabel, fontSize: 29, lineHeight: 1.2 }}>
            <span style={{ fontSize: 68, color: C.red }}>{n}</span>{title}
          </div>
          {children}
        </Plate>
      </Slam>
    </div>
  );
}

const note = { border: "3px solid #141414", padding: "22px 24px", fontWeight: 700, fontSize: 44, lineHeight: 1.15, boxSizing: "border-box" as const };

export function S4({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const off = at("turn off the yes");
  const first = at("first hide your");
  const compare = at("compare a and b");
  const second = at("second ask directly");
  const quote = at("tell me where");
  const flips = progress(t, at("flips its target"), .6);
  const third = at("and third");
  const critic = at("a stranger sent me") - 1.2;
  const pen = at("brutally honest") + .5;
  const toggled = progress(t, off + .5, .35);
  const marks = progress(t, pen - .5, .9);

  return (
    <Stage title={t < first ? "Turn off yes-man mode." : "Three ways to get the truth."} label="THE 5-WORD FIX">
      {t < first ? (
        <Plate x={360} y={370} w={1200} h={440} style={{ background: C.sand }}>
          <div style={box(80, 100)}><AiFace size={240} mood={toggled > .5 ? "straight" : "smile"} /></div>
          <div style={{ ...box(400, 96), ...inkLabel, fontSize: 48 }}>YES-MAN MODE</div>
          <div style={{ ...box(400, 192, 330), height: 150, borderRadius: 75, border: "5px solid #141414", background: toggled > .5 ? C.paper : C.red, boxSizing: "border-box" }}>
            <div style={{ ...box(10 + 180 * (1 - toggled), 10, 120), height: 120, borderRadius: 60, background: C.ink }} />
          </div>
          <div style={{ ...box(780, 206), fontSize: 100, fontWeight: 700 }}>{toggled > .5 ? "OFF" : "ON"}</div>
        </Plate>
      ) : (
        <>
          <Fix n={1} t={t} at={first} title="HIDE YOUR OPINION">
            <div style={{ ...note, ...box(36, 160, 468), background: C.sand, fontSize: 35, whiteSpace: "nowrap" }}>
              <CrossedOut p={progress(t, compare - .8, .5)}>“My friend thinks X...”</CrossedOut>
            </div>
            <div style={{ ...box(0, 262, 540), textAlign: "center", fontSize: 72, lineHeight: 1, opacity: progress(t, compare, .3) }}>↓</div>
            <div style={{ ...note, ...box(36, 350, 468), background: "#b7dfba", fontSize: 62, padding: "36px 24px", opacity: progress(t, compare, .3) }}>
              “Compare X and Y.”
            </div>
          </Fix>
          <Fix n={2} t={t} at={second} title="ASK FOR THE FLAW">
            <div style={box(36, 150, 468)}>
              <Slam t={t} at={quote}>
                <div style={{ ...note, background: C.red, boxShadow: "8px 8px 0 #141414", fontSize: 72, lineHeight: 1.02, padding: "30px 26px 36px" }}>
                  “Tell me where I'm wrong.”
                </div>
              </Slam>
            </div>
            <div style={{ ...box(36, 522, 468), display: "flex", justifyContent: "space-between", alignItems: "center", opacity: flips }}>
              <span style={{ opacity: .55, textDecoration: "line-through" }}><Label size={25}>BE POLITE</Label></span>
              <span style={{ fontSize: 40 }}>→</span>
              <Label size={25} background="#b7dfba">FIND FLAWS</Label>
            </div>
          </Fix>
          <Fix n={3} t={t} at={third} title="PRETEND IT'S A STRANGER">
            <div style={{ ...note, ...box(36, 150, 468), background: C.sand, fontSize: 38, opacity: progress(t, critic, .3) }}>
              “Review this draft like a skeptical critic”
            </div>
            <div style={{ ...box(96, 330, 260), height: 260, border: "3px solid #141414", background: C.paper, boxSizing: "border-box" }}>
              {[190, 160, 196, 120, 176].map((width, i) => (
                <div key={i} style={{ ...box(28, 40 + i * 42, width), height: 6, background: C.ink }} />
              ))}
              <svg width="254" height="254" style={box(0, 0)} fill="none" stroke={C.red} strokeWidth="8" strokeLinecap="round">
                <path d="M24 86h168" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - marks} opacity={marks ? 1 : 0} />
                <ellipse cx="92" cy="170" rx="76" ry="24" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - marks} opacity={marks ? 1 : 0} />
              </svg>
            </div>
            {t < pen - .5 ? <div style={box(376, 396)}><AiFace size={120} /></div> : (
              <svg width="190" height="250" viewBox="0 0 190 250" style={{ ...box(262, 318), rotate: `${4 * Math.sin(marks * 20)}deg` }} stroke={C.ink} strokeWidth="5" strokeLinejoin="round">
                <path d="M10 182 116 22l48 32L58 214 4 236z" fill={C.red} />
                <path d="M10 182l48 32L4 236z" fill={C.paper} />
                <path d="M116 22l14-20 48 32-14 20z" fill={C.ink} />
              </svg>
            )}
          </Fix>
        </>
      )}
      <Foley at={off + .5} name="click" />
      <Foley at={first} name="stamp" />
      <Foley at={second} name="stamp" />
      <Foley at={quote} name="ding" />
      <Foley at={third} name="stamp" />
      <Foley at={pen - .5} name="click" />
    </Stage>
  );
}
