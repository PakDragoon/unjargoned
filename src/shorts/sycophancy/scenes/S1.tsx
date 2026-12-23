import React from "react";
import { Actor, Foley, Stage, box, progress, type SceneProps } from "../../../models/Editorial";
import { ChatWindow } from "../../../pricing/Visuals";
import { AiFace, Message, Slam, hotBubble, useBeat } from "../../../sycophancy/Visuals";

const SLAM = -.06; // already landing on frame 1

export function S1({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const spoken = at("youre absolutely right");
  const beat = Math.sin(Math.PI * progress(t, spoken, .4));
  const hop = progress(t, 0, .6);

  return (
    <Stage short title="AI agrees with wrong answers." label="THE YES-MAN BOT">
      <ChatWindow x={83} y={525} w={794} h={700} name="chat / quick math" scale={.96 + .04 * progress(t, 0, .25)}>
        <Message from="dot" top={34} size={46} t={t} at={-1}>My friend says 2+2 is 5</Message>
      </ChatWindow>
      <div style={box(66, 735, 830)}>
        <Slam t={t} at={SLAM} rotate={-3} from={1.12}>
          <div style={{ ...hotBubble, scale: `${1 + .06 * beat}`, padding: "28px 34px 34px", fontSize: 112, letterSpacing: -4, lineHeight: .98 }}>
            YOU'RE<br />ABSOLUTELY<br />RIGHT!
            <div style={{ position: "absolute", right: 36, bottom: 30 }}><AiFace size={130} /></div>
          </div>
        </Slam>
      </div>
      <Actor x={790} y={1174 - 60 * Math.sin(Math.PI * hop) - 30 * beat} r={50} t={t} />
      <Foley at={0} name="slam" />
    </Stage>
  );
}
