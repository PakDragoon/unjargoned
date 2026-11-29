import React from "react";
import { Actor, Foley, Stage, Stamp, box, progress, type SceneProps } from "../../models/Editorial";
import { C } from "../../shorts/dots/theme";
import { Label, Plate, Reveal, inkLabel, usePricingBeat } from "../Visuals";

const brass = "#c39559";
const screw = { width: 12, height: 12, borderRadius: "50%", background: "#6f4b2b", border: "2px solid #141414" };

function Teacher() {
  return (
    <Plate x={176} y={327} w={525} h={354} style={{ background: brass, borderWidth: 6, borderRadius: 22 }}>
      <div style={{
        ...box(23, 23, 467), height: 296, boxSizing: "border-box",
        border: "4px solid #141414", borderRadius: 15, background: "#d6af76", padding: 26,
        boxShadow: "inset 0 0 0 7px #b2814e",
      }}>
        <div style={{ ...inkLabel, fontSize: 20 }}>GIANT FRONTIER</div>
        <div style={{ fontSize: 49, fontWeight: 700, lineHeight: 1.05, marginTop: 4 }}>
          TEACHER MODEL
        </div>
        <div style={box(27, 199)}><Label background={C.paper} size={29}>$$$</Label></div>
        <div style={{
          ...box(276, 119), width: 113, height: 113, border: "5px solid", borderRadius: "50%",
          background: "#b98751", display: "grid", placeItems: "center", boxShadow: "4px 4px #141414",
        }}>
          <span style={{ width: 78, height: 12, border: "3px solid", background: C.paper, rotate: "-28deg" }} />
        </div>
        <span style={{ ...screw, position: "absolute", right: 12, top: 12 }} />
        <span style={{ ...screw, position: "absolute", right: 12, bottom: 12 }} />
      </div>
    </Plate>
  );
}

export function S4({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const teacher = .65;
  const transfer = at("as a teacher", 17);
  const student = at("smaller faster student model", 20);
  const stamp = at("one-tenth the price", 31);
  const routing = at("smart routing", 33);
  const cheap = at("simple questions", routing + 4);
  const hard = at("expensive heavyweight", cheap + 3);
  const belt = progress(t, transfer, 1);
  const loaded = Math.min(1, Math.max(0, (t - transfer) / Math.max(4, student - transfer + 2)));
  const examples = Math.floor(2400 * loaded);

  return (
    <Stage title={t < routing ? "How smaller models learn." : "Smart routing picks the model."} label="METER 3 / MODEL SIZE">
      <Reveal t={t} at={teacher} from={-125}>
        <Teacher />
        <Actor x={126} y={593} r={49} t={t} glasses />
      </Reveal>
      <Reveal t={t} at={transfer}>
        <div style={{ ...box(701, 432, 507), opacity: belt }}>
          <div style={{ ...inkLabel, textAlign: "center", fontSize: 20 }}>GRADED EXAMPLES</div>
          <div style={{
            position: "relative", height: 125, marginTop: 12, overflow: "hidden",
            background: "#d5cbb8", border: "4px solid", borderRadius: 32, boxShadow: "6px 6px #141414",
          }}>
            <div style={{
              position: "absolute", bottom: 10, left: 0, width: "100%", height: 28,
              borderTop: "3px solid", borderBottom: "3px solid",
              background: "repeating-linear-gradient(90deg, #141414 0 3px, #958b77 3px 30px)",
            }} />
            {Array.from({ length: 5 }, (_, i) => {
              const position = (((t - transfer) * 162 + i * 111) % 583) - 59;
              return (
                <div key={i} style={{
                  ...box(position, 16, 64), ...inkLabel, fontSize: 24, background: C.paper,
                  border: "3px solid", boxShadow: "4px 4px #141414", textAlign: "center",
                  rotate: `${(i % 3 - 1) * 8}deg`, padding: "8px 0",
                }}>
                  A+
                </div>
              );
            })}
          </div>
          <div style={{ ...inkLabel, textAlign: "center", marginTop: 15 }}>{examples.toLocaleString("en-US")} EXAMPLES</div>
        </div>
      </Reveal>
      <Reveal t={t} at={student}>
        <Plate x={1209} y={391} w={562} h={263} style={{ background: C.sand, borderRadius: 15, padding: 33 }}>
          <div style={{ ...inkLabel, fontSize: 22 }}>SMALL</div>
          <div style={{ fontSize: 53, fontWeight: 700, lineHeight: 1.05, marginTop: 5 }}>STUDENT MODEL</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 25 }}>
            <Label size={27}>$</Label>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: C.green, border: "2px solid" }} />
            ))}
          </div>
        </Plate>
      </Reveal>
      <Reveal t={t} at={stamp} from={-46} duration={.23}>
        <div style={box(1403, 331)}><Stamp text="10× CHEAPER" size={35} /></div>
      </Reveal>

      <Reveal t={t} at={routing}>
        <Plate x={176} y={749} w={1595} h={234} style={{ padding: "18px 31px", background: C.paper }}>
          <div style={{ ...inkLabel, textAlign: "center", marginBottom: 29 }}>
            <Label background={C.red}>ROUTER</Label>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            <Route travel={progress(t, cheap, .8)} direction="left" prompt="Write a birthday text" target="$ STUDENT" />
            <Route travel={progress(t, hard, .8)} direction="right" prompt="Debug this contract" target="$$$ TEACHER" />
          </div>
        </Plate>
      </Reveal>
      <Foley at={teacher} name="thud" />
      <Foley at={transfer} name="whoosh" />
      <Foley at={stamp} name="stamp" />
      <Foley at={cheap} name="click" />
      <Foley at={hard} name="ding" />
    </Stage>
  );
}

function Route({ travel, direction, prompt, target }: {
  travel: number; direction: "left" | "right"; prompt: string; target: string;
}) {
  const toLeft = direction === "left";
  return (
    <div style={{
      display: "flex", flexDirection: toLeft ? "row-reverse" : "row", alignItems: "center",
      justifyContent: "space-between", gap: 12, fontSize: 27, fontWeight: 700,
      background: travel >= 1 ? "#ffb19f" : C.sand, padding: "15px 18px", border: "3px solid",
    }}>
      <span>{prompt}</span>
      <span aria-hidden style={{
        color: travel > 0 ? "#a22916" : C.ink,
        translate: `${(toLeft ? -1 : 1) * 10 * travel}px 0`,
      }}>
        {toLeft ? "←" : "→"}
      </span>
      <Label background={C.paper} size={20}>{target}</Label>
    </div>
  );
}
