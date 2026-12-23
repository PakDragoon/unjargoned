import React from "react";
import { Actor, Foley, Stage, box, progress, type SceneProps } from "../../../models/Editorial";
import { ChatWindow, Label } from "../../../pricing/Visuals";
import { CrossedOut, Slam, hotBubble, useBeat } from "../../../sycophancy/Visuals";
import { C } from "../../dots/theme";

export function S3({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const hide = at("hide your opinion");
  const tell = at("tell me where");
  const hop = progress(t, tell, .6);

  return (
    <Stage short title="Fix it in one line." label="THE 5-WORD FIX">
      <ChatWindow x={83} y={440} w={794} h={760} name="chat / your prompt">
        <div style={{ ...box(40, 38), opacity: progress(t, hide, .25) }}><Label size={30}>HIDE YOUR OPINION</Label></div>
        <div style={{ ...box(40, 118), fontSize: 52, fontWeight: 700, whiteSpace: "nowrap" }}>
          <CrossedOut p={progress(t, hide, .5)}>“My friend says it's 5...”</CrossedOut>
        </div>
      </ChatWindow>
      <div style={box(66, 716, 830)}>
        <Slam t={t} at={tell} rotate={-3}>
          <div style={{ ...hotBubble, borderRadius: 8, padding: "30px 34px 38px", fontSize: 114, letterSpacing: -4, lineHeight: .96, border: `4px solid ${C.ink}` }}>
            “TELL ME WHERE I'M WRONG.”
          </div>
        </Slam>
      </div>
      <Actor x={790} y={1148 - 50 * Math.sin(Math.PI * hop)} r={48} t={t} />
      <Foley at={hide} name="click" />
      <Foley at={tell} name="ding" />
    </Stage>
  );
}
