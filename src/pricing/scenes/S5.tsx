import React, { type ReactNode } from "react";
import { Foley, Stage, box, progress, type SceneProps } from "../../models/Editorial";
import { C } from "../../shorts/dots/theme";
import { Label, Plate, Reveal, inkLabel, usePricingBeat } from "../Visuals";

function Habit({ y, title, description, children }: {
  y: number; title: string; description: string; children: ReactNode;
}) {
  return (
    <Plate x={100} y={y} w={1710} h={160} style={{ padding: "23px 42px" }}>
      <div style={box(42, 22)}><Label background={C.red} size={26}>{title}</Label></div>
      <div style={{ ...box(42, 84, 935), fontSize: 30, fontWeight: 700 }}>{description}</div>
      <div style={{ ...box(1095, 9, 562), height: 141, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {children}
      </div>
    </Plate>
  );
}

const demoBox = { ...inkLabel, fontSize: 22, border: "3px solid #141414", padding: "14px 16px", background: C.paper };

export function S5({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const first = at("first start a new chat", 5);
  const second = at("second keep thinking", 13);
  const third = at("third for private", 20);
  const fourth = at("fourth for big jobs", 26);
  const handOff = progress(t, at("passes back", 35), .8);
  const firstCard = Math.max(.5, first - 3);
  const reset = progress(t, first + .75, .9);
  const toggle = progress(t, second + 1.5, .5);
  const running = progress(t, third + 1.4, .75);

  return (
    <Stage title="Make your free limit last." label="FOUR HABITS">
      <Reveal t={t} at={firstCard} from={-52} duration={.3}>
        <Habit y={300} title="NEW TOPIC = NEW CHAT" description="Leave the old thread behind when you switch topics.">
          <div style={{ ...demoBox, width: 213, background: C.sand, padding: "9px 13px" }}>
            <div style={{ fontSize: 17 }}>{Math.round(30 * (1 - reset))} OLD MESSAGES</div>
            {[76, 92, 52].map((width, i) => (
              <div key={width} style={{
                width: `${width * (1 - reset)}%`, height: 5, marginTop: 5,
                background: C.ink, opacity: .66 - i * .12,
              }} />
            ))}
          </div>
          <span style={{ fontSize: 36, margin: "0 16px" }}>→</span>
          <div style={{ ...demoBox, width: 175, padding: "9px 13px", background: reset === 1 ? "#e3f1e5" : C.paper }}>
            <div style={{ fontSize: 17 }}>+ NEW CHAT</div>
            <div style={{ height: 24, marginTop: 6, border: "1.5px dashed #141414", background: C.paper }} />
          </div>
        </Habit>
      </Reveal>
      <Reveal t={t} at={second} from={-52} duration={.3}>
        <Habit y={476} title="FAST FOR DRAFTS, THINKING FOR LOGIC" description="Save the scratchpad for math, code, or tricky logic.">
          <div style={{
            position: "relative", display: "flex", width: 386, padding: 5, border: "3px solid",
            height: 62, boxSizing: "border-box", background: C.sand, borderRadius: 6,
          }}>
            <div style={{
              ...box(5 + 184 * toggle, 5, 179), height: 40, background: C.red, border: "3px solid",
            }} />
            {["THINK", "FAST"].map((mode) => (
              <div key={mode} style={{
                ...inkLabel, position: "relative", width: "50%", display: "grid", placeItems: "center",
              }}>
                {mode}
              </div>
            ))}
          </div>
        </Habit>
      </Reveal>
      <Reveal t={t} at={third} from={-52} duration={.3}>
        <Habit y={652} title="LOCAL OPEN-WEIGHTS = $0 METER" description="Run a small model offline with no per-token fee.">
          <div style={{ width: 232 }}>
            <div style={{
              ...demoBox, width: 197, margin: "0 auto", borderRadius: "8px 8px 0 0",
              textAlign: "center", background: C.ink, color: C.paper, padding: "16px 0",
            }}>
              <span style={{ color: running === 1 ? "#9bdfa5" : C.paper }}>●</span> OFFLINE
            </div>
            <div style={{
              border: "3px solid #141414", height: 9, borderRadius: "0 0 9px 9px", background: C.sand,
            }} />
          </div>
          <div style={{ ...demoBox, marginLeft: 18, background: running === 1 ? "#b7dfba" : C.sand }}>$0.00</div>
        </Habit>
      </Reveal>
      <Reveal t={t} at={fourth} from={-52} duration={.3}>
        <Habit y={828} title="BIG JOB = SIDE SESSION" description="A sub-agent does the reading; only a summary comes back.">
          <div style={{ ...demoBox, width: 190, padding: "9px 13px", background: C.sand }}>
            <div style={{ fontSize: 17 }}>SIDE SESSION</div>
            <div style={{ fontSize: 15, marginTop: 4 }}>{400} PAGES READ</div>
          </div>
          <div style={{ position: "relative", width: 110, height: 60 }}>
            <div style={{
              ...demoBox, position: "absolute", top: 12, left: -10 + 100 * handOff, padding: "4px 8px", fontSize: 15,
              background: C.yellow, opacity: handOff > 0 && handOff < 1 ? 1 : 0,
            }}>SUMMARY</div>
          </div>
          <div style={{ ...demoBox, width: 170, padding: "9px 13px", background: handOff === 1 ? "#e3f1e5" : C.paper }}>
            <div style={{ fontSize: 17 }}>MAIN CHAT</div>
            <div style={{ fontSize: 15, marginTop: 4 }}>{handOff === 1 ? "+1 SHORT NOTE" : "STAYS SMALL"}</div>
          </div>
        </Habit>
      </Reveal>
      <Foley at={firstCard} name="stamp" />
      <Foley at={fourth} name="stamp" />
      <Foley at={second} name="stamp" />
      <Foley at={third} name="stamp" />
    </Stage>
  );
}
