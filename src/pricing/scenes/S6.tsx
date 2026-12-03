import React from "react";
import { Foley, Stage, box, type SceneProps } from "../../models/Editorial";
import { C } from "../../shorts/dots/theme";
import { Label, Plate, Reveal, inkLabel, usePricingBeat } from "../Visuals";

const recap = [
  { icon: "Aa", title: "TOKENS", detail: "Output costs more, cached input less" },
  { icon: "≋", title: "THINKING SCRATCHPAD", detail: "Private tokens for reasoning" },
  { icon: "↓$", title: "DISTILLED MODELS", detail: "Smaller models for routine work" },
];

export function S6({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const cues = [at("tokens", 0), at("thinking", 3), at("distilled", 6)];
  const next = at("next up", 9);

  return (
    <Stage title="Three meters behind AI pricing." label="RECAP">
      <Plate x={100} y={305} w={1718} h={390} style={{ background: C.sand }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", height: "100%", alignItems: "stretch" }}>
          {recap.map(({ icon, title, detail }, i) => (
            <div key={title} style={{ position: "relative", borderRight: i < 2 ? "3px solid #141414" : undefined }}>
              <Reveal t={t} at={cues[i]} from={-31}>
                <div style={{ padding: "33px 29px" }}>
                  <div style={{
                    ...inkLabel, fontSize: 62, background: C.red, border: "3px solid", boxShadow: "6px 6px #141414",
                    width: 121, height: 102, display: "grid", placeItems: "center", marginBottom: 33,
                  }}>
                    {icon}
                  </div>
                  <div style={{ fontSize: 38, fontWeight: 700, marginBottom: 13 }}>{title}</div>
                  <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.3 }}>{detail}</div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </Plate>
      <Reveal t={t} at={next}>
        <div style={box(101, 778, 773)}>
          <Label background={C.red}>WATCH NEXT</Label>
          <div style={{ fontWeight: 700, fontSize: 43, lineHeight: 1.12, marginTop: 15 }}>
            How AI agents safely connect to email, calendars, and files
          </div>
        </div>
      </Reveal>
      {cues.map((cue, i) => <Foley key={i} at={cue} name="click" />)}
    </Stage>
  );
}
