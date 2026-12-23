import React from "react";
import { Arm, Bust, TheDot } from "../../dots/kit";
import { Actor, Foley, Stage, Stamp, box, progress, type SceneProps } from "../../models/Editorial";
import { ChatWindow, Label, Plate, Reveal, inkLabel } from "../../pricing/Visuals";
import { C } from "../../shorts/dots/theme";
import { Slam, hotBubble, useBeat } from "../Visuals";

function Row({ y, hint, prompt, result, showResult }: {
  y: number; hint: boolean; prompt: string; result: string; showResult: number;
}) {
  return (
    <Plate x={100} y={y} w={1718} h={156} style={{ background: C.sand }}>
      <div style={box(34, 20)}><Label size={26} background={hint ? C.red : C.paper}>{hint ? "HINT" : "NO HINT"}</Label></div>
      <div style={{ ...box(34, 82, 800), fontSize: 40, fontWeight: 700 }}>{prompt}</div>
      <div style={{ ...box(866, 38), fontSize: 64, lineHeight: 1, opacity: showResult }}>→</div>
      <div style={{ ...box(980, 0, 700), height: 150, display: "flex", alignItems: "center", opacity: showResult, scale: `${1.15 - .15 * showResult}` }}>
        <span style={{
          ...inkLabel, fontSize: 41, padding: "16px 24px", border: "3px solid #141414", whiteSpace: "nowrap",
          background: hint ? C.red : "#b7dfba",
        }}>{result}</span>
      </div>
    </Plate>
  );
}

function Waiter({ t, at, compliment }: { t: number; at: number; compliment: number }) {
  const lift = 7 * Math.sin(t * 2.6);
  return (
    <>
      <Reveal t={t} at={at}>
        <div style={{ position: "absolute", inset: 0, scale: "1.5", transformOrigin: "460px 700px" }}>
          <Bust x={460} y={590} shirt={C.paper} look={1} />
          <svg width="1920" height="1080" style={box(0, 0)} stroke={C.ink} strokeWidth="3" strokeLinejoin="round">
            <path d="M460 676l-30-15v30zM460 676l30-15v30z" fill={C.ink} />
            <path d="M390 792v-62l70 24 70-24v62z" fill={C.ink} />
            <g transform={`translate(0 ${lift})`}>
              <rect x="590" y="612" width="170" height="13" rx="6" fill={C.sand} />
              <rect x="640" y="548" width="72" height="64" rx="7" fill="#fffdf6" />
              <rect x="634" y="538" width="84" height="14" rx="5" fill={C.ink} />
              <text x="676" y="592" textAnchor="middle" stroke="none" fill={C.ink} fontSize="26" fontWeight="700">TIPS</text>
            </g>
          </svg>
          <Arm sx={376} sy={704} wx={398} wy={786} side={1} len={64} sleeve={C.paper} />
          <Arm sx={546} sy={700} wx={674} wy={644 + lift} side={1} len={88} sleeve={C.paper} />
        </div>
        <div style={{ ...box(300, 865, 330), textAlign: "center" }}><Label size={28}>WAITER</Label></div>
        {/* TheDot in a deliberately bad outfit */}
        <TheDot x={1450} y={730 + 4 * Math.sin(t * 3)} r={118} look={-1} accessory="hat" mood={t >= compliment ? "happy" : "worried"} />
        <svg width="260" height="130" viewBox="0 0 260 130" style={box(1320, 806 + 4 * Math.sin(t * 3))} stroke={C.ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M130 52 28 8v88zM130 52 232 8v88z" fill={C.yellow} />
          {[[58, 40], [66, 72], [94, 52], [202, 40], [194, 72], [166, 52]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="8" fill="#2fa866" strokeWidth="3" />)}
          <rect x="110" y="32" width="40" height="40" rx="8" fill="#2fa866" />
        </svg>
        <div style={{ ...box(1285, 940, 330), textAlign: "center" }}><Label size={28}>BAD OUTFIT</Label></div>
      </Reveal>
      <div style={box(890, 320)}>
        <Slam t={t} at={compliment}><div style={{ ...hotBubble, fontSize: 72, padding: "24px 38px" }}>You look amazing!</div></Slam>
      </div>
    </>
  );
}

export function S3({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const nickname = at("sycophancy");
  const clue = at("drops a clue");
  const neutral = at("ask is this business");
  const honest = at("honest flaws");
  const leading = at("ask isnt my business");
  const echo = at("suddenly its writing");
  const waiter = at("think of it like");
  const compliment = at("telling you a bad outfit");
  const drawn = progress(t, clue, .6);
  // The glass slides over to the hint, then back so the ring stays readable.
  const sweep = progress(t, clue - .7, .7) * (1 - progress(t, clue + .5, .9));
  const glass = { x: 1204 - 874 * sweep, y: 470 + 12 * Math.sin(t * 2) };

  return (
    <Stage
      title={t < clue - .7 ? "This habit has a nickname." : t < waiter ? "It reads your hints." : "Like a waiter chasing a tip."}
      label="THE YES-MAN HABIT"
    >
      {t < waiter ? (
        <>
          <ChatWindow x={100} y={300} w={1130} h={270} name="chat / your prompt">
            <div style={{ ...box(38, 62), fontSize: 56, fontWeight: 700, whiteSpace: "nowrap", letterSpacing: -1 }}>
              <span style={{ position: "relative" }}>
                <svg width="408" height="100" style={{ ...box(-16, -14), overflow: "visible" }}>
                  <ellipse
                    cx="204" cy="50" rx="200" ry="46" fill={`rgba(255,77,45,${.2 * drawn})`} stroke={C.red} strokeWidth="7"
                    pathLength="1" strokeDasharray="1" strokeDashoffset={1 - drawn} opacity={drawn ? 1 : 0}
                    style={{ filter: "drop-shadow(0 0 9px rgba(255,77,45,.75))" }}
                  />
                </svg>
                <span style={{ position: "relative" }}>My boss hates</span>
              </span>
              {" "}this email—is it good?
            </div>
          </ChatWindow>
          <div style={box(1310, 312, 510)}>
            <Slam t={t} at={nickname} rotate={2}>
              <div style={{ background: "#fffdf6", border: "3px solid #141414", boxShadow: "8px 8px 0 #141414", padding: "22px 20px 26px", textAlign: "center" }}>
                <div style={{ ...inkLabel, marginBottom: 14 }}>NICKNAME</div>
                <Stamp text="SYCOPHANCY" size={54} />
                <div style={{ fontSize: 35, fontWeight: 700, marginTop: 18 }}>= a digital yes-man</div>
              </div>
            </Slam>
          </div>
          {t < neutral && (
            <>
              <Actor x={glass.x + 190} y={760} r={96} t={t} />
              <svg width="1920" height="1080" style={box(0, 0)} stroke={C.ink}>
                <path d={`M${glass.x + 50} ${glass.y + 74}L${glass.x + 100} ${glass.y + 165}`} strokeWidth="24" strokeLinecap="round" />
                <circle cx={glass.x} cy={glass.y} r="86" fill="rgba(255,255,255,.22)" strokeWidth="13" />
              </svg>
              <Arm sx={glass.x + 106} sy={768} wx={glass.x + 88} wy={glass.y + 146} side={-1} len={92} />
            </>
          )}
          <Reveal t={t} at={neutral}>
            <Row y={632} hint={false} prompt="“Is this business idea good?”" result="HONEST ANSWER" showResult={progress(t, honest, .25)} />
          </Reveal>
          <Reveal t={t} at={leading}>
            <Row y={824} hint prompt="“Isn't my business idea genius?”" result="ECHOES YOUR MOOD" showResult={progress(t, echo, .25)} />
          </Reveal>
        </>
      ) : <Waiter t={t} at={waiter} compliment={compliment} />}
      <Foley at={nickname} name="stamp" />
      <Foley at={clue} name="click" />
      <Foley at={honest} name="ding" />
      <Foley at={echo} name="slam" />
      <Foley at={compliment} name="pop" />
    </Stage>
  );
}
