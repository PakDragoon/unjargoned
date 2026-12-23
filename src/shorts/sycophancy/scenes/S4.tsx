import React from "react";
import { Foley, Stage, box, type SceneProps } from "../../../models/Editorial";
import { Plate, Reveal, inkLabel } from "../../../pricing/Visuals";
import { useBeat } from "../../../sycophancy/Visuals";
import { C } from "../../dots/theme";

const fixes = ["HIDE YOUR OPINION", "ASK FOR THE FLAW", "PRETEND IT'S A STRANGER"];

export function S4({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const arrow = at("linked");

  return (
    <Stage short title="All three honest AI fixes." label="THE FULL BREAKDOWN">
      <Plate x={83} y={500} w={794} h={330} style={{ background: C.sand }}>
        {fixes.map((fix, i) => (
          <div key={fix} style={{ ...box(30, 26 + i * 94, 728), display: "flex", alignItems: "center", gap: 24, ...inkLabel, fontSize: 38, letterSpacing: 0 }}>
            <span style={{ width: 76, height: 76, display: "grid", placeItems: "center", border: "3px solid #141414", background: C.red, fontSize: 46, boxSizing: "border-box" }}>{i + 1}</span>
            <span style={{ position: "relative", flex: 1, height: 50 }}><Reveal t={t} at={.1 + i * .24} from={-20}>{fix}</Reveal></span>
          </div>
        ))}
      </Plate>
      <Reveal t={t} at={arrow} from={-80} duration={.3}>
        <div style={{ ...box(182, 880, 595), textAlign: "center", fontSize: 50, fontWeight: 700 }}>
          Watch the related video
          <div aria-hidden style={{
            width: 220, height: 270, margin: "18px auto 0", translate: `0 ${9 * Math.sin(t * 6)}px`,
            filter: "drop-shadow(6px 8px 0 #141414)",
          }}>
            <div style={{
              width: "100%", height: "100%", background: C.red,
              clipPath: "polygon(32% 0, 68% 0, 68% 56%, 100% 56%, 50% 100%, 0 56%, 32% 56%)",
            }} />
          </div>
        </div>
      </Reveal>
      <Foley at={arrow} name="pop" />
    </Stage>
  );
}
