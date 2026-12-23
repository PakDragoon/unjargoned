import React from "react";
import { Actor, Foley, Stage, box, progress, type SceneProps } from "../../models/Editorial";
import { Label, Plate, Reveal, inkLabel } from "../../pricing/Visuals";
import { C } from "../../shorts/dots/theme";
import { AiFace, hotBubble, useBeat } from "../Visuals";

const recap = [
  ["THUMBS-UP TRAINING", "YES-MAN", C.red],
  ["HIDE YOUR OPINION", "HONEST AI", "#b7dfba"],
];

// Everything stays left of x=930 or above y=280: the lower right belongs to the YouTube end screen.
export function S5({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const brilliant = at("thats a brilliant");
  const cues = [at("chasing a thumbs up"), at("chasing a thumbs up") + 1];
  const next = at("and if youre wondering");
  const summary = progress(t, cues[0] - .5, .45);
  const hop = progress(t, next, .7);

  return (
    <Stage title={t < next ? "Pause before you believe it." : "One more thing..."} label="RECAP">
      <div style={{ position: "absolute", inset: 0, opacity: summary }}><Plate x={100} y={300} w={820} h={250} style={{ background: C.sand }}>
        {recap.map(([left, right, color], i) => (
          <div key={left} style={{
            ...box(0, i * 122, 814), height: 122, display: "flex", alignItems: "center", gap: 18, padding: "0 28px",
            boxSizing: "border-box", borderTop: i ? "3px solid #141414" : undefined, ...inkLabel, fontSize: 35, letterSpacing: 0,
            opacity: progress(t, cues[i], .3), whiteSpace: "nowrap",
          }}>
            <span style={{ width: 400 }}>{left}</span><span>=</span>
            <span style={{ background: color, border: "3px solid #141414", padding: "10px 18px" }}>{right}</span>
          </div>
        ))}
      </Plate></div>
      {t < next ? (
        <div style={{ ...box(100, 340 + 282 * summary, 820), display: "flex", alignItems: "center", gap: 24 }}>
          <AiFace size={120} />
          <div style={{ ...hotBubble, fontSize: 60, padding: "28px 34px" }}>{t < brilliant ? ".".repeat(1 + Math.floor(t * 4) % 3) : "That's a brilliant point!"}</div>
        </div>
      ) : (
        <Reveal t={t} at={next}>
          <div style={box(100, 620, 800)}>
            <Label background={C.red} size={28}>WATCH NEXT →</Label>
            <div style={{ fontWeight: 700, fontSize: 52, lineHeight: 1.1, marginTop: 20 }}>Why one long file burns through your free AI limit</div>
          </div>
        </Reveal>
      )}
      <Actor x={190 + 610 * hop} y={690 + 244 * summary - 14 * Math.sin(Math.PI * hop)} r={84} t={t} worried={t >= brilliant && t < next} />
      <Foley at={brilliant} name="pop" />
      {cues.map((cue) => <Foley key={cue} at={cue} name="click" />)}
    </Stage>
  );
}
