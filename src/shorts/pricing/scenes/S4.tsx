import React from "react";
import { Foley, Stage, box, type SceneProps } from "../../../models/Editorial";
import { C } from "../../dots/theme";
import { Plate, Reveal, inkLabel, usePricingBeat } from "../../../pricing/Visuals";

const meters = [
  ["Aa", "TOKENS"],
  ["≋", "THINKING"],
  ["↓$", "MODEL SIZE"],
];

export function S4({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const arrow = at("below", 2.2);
  const metersAt = at("three hidden meters", 3.7);

  return (
    <Stage short title="See all three meters." label="THE FULL BREAKDOWN">
      <Plate x={83} y={539} w={794} h={305} style={{ background: C.sand, padding: "36px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, textAlign: "center" }}>
          {meters.map(([icon, label], i) => (
            <div key={label} style={{ position: "relative", height: 211 }}>
              <Reveal t={t} at={metersAt + i * .24} from={-27}>
                <div style={{
                  ...inkLabel, fontSize: 60, background: i === 0 ? C.red : C.paper,
                  border: "3px solid", boxShadow: "6px 6px #141414", width: 110,
                  height: 111, display: "grid", placeItems: "center", margin: "12px auto 26px",
                }}>
                  {icon}
                </div>
                <div style={{ ...inkLabel, fontSize: 25, whiteSpace: "nowrap" }}>{label}</div>
              </Reveal>
            </div>
          ))}
        </div>
      </Plate>
      <Reveal t={t} at={arrow} from={-80} duration={.3}>
        <div style={{
          ...box(182, 897, 595), textAlign: "center", fontSize: 50, fontWeight: 700,
        }}>
          Watch the related video
          <div aria-hidden style={{
            width: 160, height: 195, margin: "18px auto 0", translate: `0 ${9 * Math.sin(t * 6)}px`,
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
