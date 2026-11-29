import React from "react";
import { Foley, Stage, box, progress, type SceneProps } from "../../models/Editorial";
import { C } from "../../shorts/dots/theme";
import { ChatWindow, Label, Reveal, inkLabel, usePricingBeat } from "../Visuals";

const grid = Array.from({ length: 800 }, (_, i) => i);

function Cost({ amount }: { amount: string }) {
  return (
    <div style={{
      ...inkLabel, display: "flex", justifyContent: "space-between", alignItems: "center",
      borderTop: "3px solid", paddingTop: 14, fontSize: 25,
    }}>
      <span>COST</span>
      <span style={{ fontSize: 41 }}>${amount}</span>
    </div>
  );
}

export function S3({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const fast = .25;
  const quickReply = at("printing your answer", 5);
  const thinking = 1.1;
  const scratch = at("private scratchpad", 16);
  const final = Math.max(scratch + 2, at("two-sentence answer", 25));
  const fill = Math.min(1, Math.max(0, (t - scratch) / (final - scratch - .45)));
  const cost = t < final ? (fill * .11).toFixed(2) : "0.12";

  return (
    <Stage title="The answer you don’t see." label="METER 2 / HIDDEN THINKING">
      <Reveal t={t} at={fast}>
        <ChatWindow x={100} y={310} w={820} h={650} name="fast mode">
          <div style={box(40, 29, 726)}>
            <Label size={28}>FAST MODE</Label>
            <div style={{ fontSize: 46, fontWeight: 700, margin: "21px 0 14px" }}>What's 17 × 24?</div>
          </div>
          <Reveal t={t} at={quickReply}>
            <div style={{ ...box(43, 207), fontSize: 145, fontWeight: 700, letterSpacing: -8, lineHeight: 1 }}>
              408
            </div>
            <div style={box(54, 365)}><Label background="#b7dfba">1 OUTPUT TOKEN</Label></div>
          </Reveal>
          <div style={box(40, 495, 726)}><Cost amount={t >= quickReply ? "0.01" : "0.00"} /></div>
        </ChatWindow>
      </Reveal>
      <Reveal t={t} at={thinking}>
        <ChatWindow x={1000} y={310} w={820} h={650} name="thinking mode">
          <div style={box(40, 29, 726)}>
            <Label background={C.red} size={28}>THINKING MODE</Label>
            <div style={{ fontSize: 45, fontWeight: 700, margin: "21px 0 14px" }}>Fix this broken budget formula</div>
          </div>
          <Reveal t={t} at={scratch} from={18}>
            <div style={{
              ...box(40, 173, 726), height: 213, background: "#ff4d2d26", border: "3px solid",
              boxSizing: "border-box", padding: "14px 18px", overflow: "hidden",
            }}>
              <div style={{ ...inkLabel, fontSize: 20, display: "flex", justifyContent: "space-between" }}>
                <span>PRIVATE SCRATCHPAD</span>
                <span>{Math.floor(fill * 800)} / 800 TOKENS</span>
              </div>
              <div style={{ position: "relative", height: 98, marginTop: 10, overflow: "hidden" }}>
                <div style={{
                  display: "grid", gridTemplateColumns: "repeat(40, 1fr)", gap: "2px 4px",
                  translate: `0 ${-38 * fill}px`,
                }}>
                  {grid.map((i) => (
                    <span key={i} style={{
                      height: 5, borderRadius: 1,
                      background: i < fill * 800 ? C.red : "#d8b9ad",
                      opacity: i % 7 === 0 ? .56 : 1,
                    }} />
                  ))}
                </div>
              </div>
              <div style={{ ...inkLabel, fontSize: 17, marginTop: 9 }}>
                {fill < .32 ? "CHECKING CELL REFERENCES" : fill < .68 ? "TESTING THE FORMULA" : "VERIFYING THE TOTAL"}
              </div>
            </div>
          </Reveal>
          <Reveal t={t} at={final}>
            <div style={{ ...box(40, 409, 726), display: "flex", alignItems: "center", gap: 22 }}>
              <span style={{ fontSize: 57, fontWeight: 700, lineHeight: 1 }}>Done!</span>
              <Label background="#b7dfba">2 OUTPUT TOKENS</Label>
            </div>
          </Reveal>
          <div style={box(40, 495, 726)}><Cost amount={cost} /></div>
        </ChatWindow>
      </Reveal>
      <div style={{ ...box(100, 1000, 1720), ...inkLabel, textAlign: "right", fontSize: 19 }}>
        ILLUSTRATIVE TOKEN COUNTS AND COSTS
      </div>
      <Foley at={fast} name="whoosh" />
      <Foley at={thinking} name="whoosh" />
      {[.1, .29, .48, .67, .86].map((portion) => (
        <Foley key={portion} at={scratch + (final - scratch) * portion} name="tick" />
      ))}
      <Foley at={final} name="ding" />
    </Stage>
  );
}
