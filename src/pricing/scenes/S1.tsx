import React from "react";
import { Actor, Foley, Stage, box, progress, type SceneProps } from "../../models/Editorial";
import { C } from "../../shorts/dots/theme";
import { ChatWindow, Label, Pdf, Reveal, inkLabel, usePricingBeat } from "../Visuals";

const prompt = "Give me 5 dinner ideas";

export function S1({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const leftType = at("dinner", 2) - .6;
  const accepted = leftType + 1.5;
  const upload = at("upload", 6);
  const summarize = at("summarize", 9);
  const denied = Math.max(summarize + .7, at("locked", 10));
  const transfer = progress(t, upload - 1, 1.2);
  const windowScale = .975 + .025 * progress(t, 0, .24);

  return (
    <Stage title="One prompt. Two outcomes." label="THE FREE LIMIT">
      <ChatWindow x={100} y={330} w={815} h={505} name="chat / dinner ideas" scale={windowScale}>
        <div style={{ ...box(38, 35), ...inkLabel }}>TEXT PROMPT</div>
        <div style={{ ...box(42, 108, 720), fontSize: 55, fontWeight: 700 }}>
          {prompt.slice(0, Math.floor(prompt.length * progress(t, leftType, 1.3)))}
          {t < accepted && <span style={{ color: C.red }}>▏</span>}
        </div>
        <Reveal t={t} at={accepted}>
          <div style={{ ...box(46, 219), display: "flex", alignItems: "center", gap: 19 }}>
            <span style={{ fontSize: 78, color: C.green, lineHeight: 1 }}>✓</span>
            <span style={{ fontSize: 43, fontWeight: 700 }}>Sent</span>
          </div>
        </Reveal>
        <Actor x={662} y={355} r={60} t={t} />
      </ChatWindow>
      <ChatWindow x={1005} y={330} w={815} h={505} name="chat / file upload" scale={windowScale}>
        <div style={{ ...box(38, 35), ...inkLabel }}>FILE + TEXT PROMPT</div>
        <div style={{ ...box(43 + 139 * (1 - transfer), 109 - 20 * Math.sin(transfer * Math.PI)), opacity: transfer }}>
          <Pdf width={116} />
        </div>
        <Reveal t={t} at={upload + .17}>
          <div style={box(202, 117)}><Label>50-PAGE PDF</Label></div>
        </Reveal>
        <div style={{ ...box(202, 168, 555), fontSize: 52, fontWeight: 700 }}>
          {"Summarize".slice(0, Math.floor(9 * progress(t, summarize, .6)))}
        </div>
        <Actor x={683 - 24 * transfer} y={354 - 166 * transfer} r={58} t={t} worried={t >= denied} />
        <Reveal t={t} at={denied} from={-140} duration={.23}>
          <div style={{
            ...box(40, 264, 728), border: "3px solid", boxShadow: "8px 8px #141414",
            background: C.red, textAlign: "center", fontSize: 35, fontWeight: 700,
            padding: "12px 10px", boxSizing: "border-box", rotate: "-2deg",
          }}>
            LIMIT REACHED — TRY AGAIN IN 3 HOURS
          </div>
        </Reveal>
      </ChatWindow>
      <Reveal t={t} at={at("three hidden meters", 21)}>
        <div style={{ ...box(100, 914, 1720), display: "flex", gap: 18, justifyContent: "center" }}>
          <Label background={C.red}>TOKENS</Label>
          <Label>THINKING TIME</Label>
          <Label>MODEL SIZE</Label>
        </div>
      </Reveal>
      <Foley at={0} name="pop" />
      <Foley at={accepted} name="ding" />
      <Foley at={denied} name="slam" />
    </Stage>
  );
}
