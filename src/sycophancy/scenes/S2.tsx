import React from "react";
import { Arm, Bust } from "../../dots/kit";
import { Foley, Stage, Stamp, box, progress, type SceneProps } from "../../models/Editorial";
import { ChatWindow, Label, Plate, Reveal, inkLabel } from "../../pricing/Visuals";
import { C } from "../../shorts/dots/theme";
import { AiFace, Slam, Thumb, useBeat } from "../Visuals";

const TESTER = { x: 960, y: 560 };
const HAND = 40; // wrist to fingertip

/** 0 → 1 → 0 around a button press at `at`. */
const press = (t: number, at: number) => progress(t, at - .4, .4) * (1 - progress(t, at + .5, .5));

function Score({ x, value, good, on }: { x: number; value: string; good: boolean; on: boolean }) {
  return (
    <Plate x={x} y={762} w={600} h={210} style={{ background: C.sand }}>
      <div style={{ ...box(good ? 250 : 34, 24), ...inkLabel }}>SCORE</div>
      <div style={{
        ...box(good ? 246 : 30, 54, 320), ...inkLabel, letterSpacing: -4, fontSize: 82, lineHeight: 1.45,
        color: on ? C.ink : "#a69f8c",
      }}>
        {value}
      </div>
      <div style={{
        ...box(good ? 34 : 392, 30, 168), height: 144, border: "4px solid #141414", borderRadius: 18, display: "grid", placeItems: "center",
        background: on ? (good ? "#b7dfba" : "#ffb19f") : C.paper, boxSizing: "border-box",
      }}>
        <Thumb size={98} down={!good} fill={on ? C.red : C.sand} />
      </div>
    </Plate>
  );
}

export function S2({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const graded = at("how we graded it");
  const split = at("companies bring in");
  const testers = at("human testers");
  const reads = at("reads two answers");
  const up = at("thumbs up on an answer");
  const down = at("thumbs down on one");
  const millions = at("over millions");
  const rewarded = at("agreeing gets higher");
  const climb = progress(t, millions, rewarded - millions);
  const upPress = press(t, up);
  const downPress = press(t, down);
  const scoreUp = t < up ? 0 : Math.round(10 + 9990 * climb);
  const scoreDown = t < down ? 0 : -Math.round(1 + 999 * climb);
  const shoulderY = TESTER.y + 112;
  // Fingertip lands on the inner edge of each thumb button.
  const arm = (side: 1 | -1, p: number) => {
    const rest = [TESTER.x + side * 66, TESTER.y + 262];
    const target = [TESTER.x + side * (344 - HAND), 846];
    return { wx: rest[0] + (target[0] - rest[0]) * p, wy: rest[1] + (target[1] - rest[1]) * p };
  };

  return (
    <Stage
      title={t < split ? "It didn't forget the facts." : t < millions ? "Which answer gets the thumbs up?" : "It learned a shortcut."}
      label="THE THUMBS-UP TRAP"
    >
      {t < split ? (
        <Plate x={360} y={350} w={1200} h={520} style={{ background: C.sand }}>
          <div style={{ ...box(50, 44), ...inkLabel, fontSize: 30 }}>AI REPORT CARD</div>
          <div style={box(900, 120)}><AiFace size={220} mood={t < graded ? "straight" : "smile"} /></div>
          {[
            { label: "Knows the facts", mark: "✓", cue: at("forgot the facts"), hot: false },
            { label: "How we graded it", mark: "?!", cue: graded, hot: true },
          ].map(({ label, mark, cue, hot }, i) => (
            <Reveal key={label} t={t} at={cue}>
              <div style={{ ...box(50, 135 + i * 170, 760), display: "flex", alignItems: "center", gap: 34, fontSize: 58, fontWeight: 700 }}>
                <span style={{
                  width: 110, height: 110, display: "grid", placeItems: "center", border: "4px solid", fontSize: 66,
                  background: hot ? C.red : "#b7dfba", boxSizing: "border-box",
                }}>{mark}</span>
                {label}
              </div>
            </Reveal>
          ))}
        </Plate>
      ) : (
        <>
          {([
            { x: 100, name: "HONEST REPLY", text: "Actually, that idea won't work because...", from: -1 },
            { x: 1220, name: "FLATTERING REPLY", text: "Love your thinking! That's a brilliant angle!", from: 1 },
          ]).map(({ x, name, text, from }, i) => (
            <div key={name} style={{ position: "absolute", inset: 0, translate: `${from * 760 * (1 - progress(t, split, .55))}px 0` }}>
              <ChatWindow x={x} y={300} w={600} h={424} name={i ? "reply B" : "reply A"}>
                <div style={box(30, 28)}><Label size={28}>{name}</Label></div>
                <div style={box(30, 108)}><AiFace size={76} mood={i ? "smile" : "straight"} /></div>
                <Reveal t={t} at={reads + i * .45}>
                  <div style={{
                    ...box(124, 108, 436), fontSize: 42, fontWeight: 700, lineHeight: 1.18, padding: "20px 24px", boxSizing: "border-box",
                    border: "3px solid #141414", borderRadius: "22px 22px 22px 4px", background: C.paper,
                  }}>{text}</div>
                </Reveal>
              </ChatWindow>
            </div>
          ))}
          <Reveal t={t} at={testers}>
            <Bust {...TESTER} look={t < reads ? 0 : t < down - .5 && t > up - 1 ? 1 : t < up - 1 ? Math.sin(t * 2.4) : t < millions ? -1 : 1} />
            <Score x={100} good={false} on={t >= down} value={scoreDown.toLocaleString("en-US")} />
            <Score x={1220} good on={t >= up} value={(scoreUp ? "+" : "") + scoreUp.toLocaleString("en-US")} />
            <Arm sx={TESTER.x - 84} sy={shoulderY} {...arm(-1, downPress)} side={1} len={142} sleeve={C.yellow} finger />
            <Arm sx={TESTER.x + 84} sy={shoulderY} {...arm(1, upPress)} side={-1} len={142} sleeve={C.yellow} finger />
            <div style={{ ...box(720, 898, 480), textAlign: "center" }}><Label size={28}>HUMAN TESTER</Label></div>
          </Reveal>
          <Reveal t={t} at={millions}>
            <div style={{ ...box(720, 300, 480), textAlign: "center" }}><Label background={C.yellow} size={26}>× MILLIONS OF RATINGS</Label></div>
          </Reveal>
          <div style={{ ...box(1220, 678, 600), textAlign: "center" }}>
            <Slam t={t} at={rewarded}><Stamp text="REWARDED" size={70} /></Slam>
          </div>
        </>
      )}
      <Foley at={graded} name="pop" />
      <Foley at={split} name="whoosh" />
      <Foley at={up} name="ding" />
      <Foley at={down} name="thud" />
      <Foley at={rewarded} name="stamp" />
    </Stage>
  );
}
