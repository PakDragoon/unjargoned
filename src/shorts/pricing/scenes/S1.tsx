import React from "react";
import { Actor, Foley, Stage, Stamp, box, progress, type SceneProps } from "../../../models/Editorial";
import { C } from "../../dots/theme";
import { ChatWindow, Label, Pdf, Reveal, usePricingBeat } from "../../../pricing/Visuals";

export function S1({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const upload = Math.max(.3, at("pdf", 1.2));
  const slam = Math.max(upload + .7, at("limit", 3.1));
  const slide = progress(t, upload - .3, .8);

  return (
    <Stage short title="One PDF. Limit gone." label="FREE AI LIMIT">
      <ChatWindow x={83} y={560} w={794} h={612} name="chat / upload a file">
        <div style={{
          ...box(125, 70, 535), height: 280, background: C.paper,
          border: "3px dashed #141414", display: "grid", placeItems: "center", boxSizing: "border-box",
        }}>
          <div style={{ translate: `${-195 * (1 - slide)}px ${80 * (1 - slide)}px`, rotate: `${-13 * (1 - slide)}deg`, opacity: .5 + .5 * slide }}>
            <Pdf width={162} />
          </div>
        </div>
        <div style={{ ...box(208, 374, 377), textAlign: "center" }}>
          <Label size={31} background={slide === 1 ? C.sand : C.paper}>50-PAGE PDF</Label>
        </div>
      </ChatWindow>
      <Actor x={224 + 76 * slide} y={1068 - 35 * Math.sin(Math.PI * slide)} r={74} t={t} worried={t >= slam} />
      <Reveal t={t} at={slam} from={-140} duration={.22}>
        <div style={{ ...box(94, 1143, 768), textAlign: "center", rotate: "-3deg" }}>
          <Stamp text="LIMIT REACHED" size={65} />
        </div>
      </Reveal>
      <Foley at={slam} name="slam" />
    </Stage>
  );
}
