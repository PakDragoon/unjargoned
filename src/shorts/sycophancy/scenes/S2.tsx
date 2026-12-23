import React from "react";
import { Foley, Stage, Stamp, box, progress, type SceneProps } from "../../../models/Editorial";
import { Label, Plate, inkLabel } from "../../../pricing/Visuals";
import { AiFace, Slam, Thumb, useBeat } from "../../../sycophancy/Visuals";
import { C } from "../../dots/theme";

export function S2({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const testers = at("human testers");
  const up = at("higher scores");
  const yesMan = at("polite yes man");
  const down = at("correcting you");
  const chase = progress(t, .2, testers - .2);
  const cards = [
    { x: 83, title: "HONEST", text: "Actually, 2+2 is 4.", on: t >= down, good: false, score: "-1" },
    { x: 492, title: "FLATTERING", text: "Great point! It's 5!", on: t >= up, good: true, score: "+10" },
  ];

  return (
    <Stage short title={t < testers ? "It's chasing a thumbs up." : "Agreeing scored higher."} label="WHY IT HAPPENS">
      {t < testers ? (
        <Plate x={83} y={560} w={794} h={560} style={{ background: C.sand }}>
          <div style={{ ...box(60 + 190 * chase, 205 - 36 * Math.abs(Math.sin(t * 7))) }}><AiFace size={200} /></div>
          <div style={{ ...box(420 + 110 * chase, 140 + 14 * Math.sin(t * 5)), rotate: `${7 * Math.sin(t * 6)}deg` }}><Thumb size={210} /></div>
          <div style={{ ...box(40, 440, 708), borderTop: "4px solid #141414" }} />
        </Plate>
      ) : cards.map(({ x, title, text, on, good, score }) => (
        <Plate key={title} x={x} y={545} w={385} h={640} style={{ background: good && on ? "#ffded4" : "#fffdf6" }}>
          <div style={{ padding: "26px 26px 0" }}>
            <Label size={31}>{title}<br />ANSWER</Label>
            <div style={{
              fontSize: 47, fontWeight: 700, lineHeight: 1.12, marginTop: 26, border: "3px solid #141414", minHeight: 158,
              padding: "18px 20px", borderRadius: "20px 20px 20px 4px", background: C.paper, boxSizing: "border-box",
            }}>{text}</div>
          </div>
          <div style={{
            ...box(26, 412), scale: `${on ? 1.25 - .25 * progress(t, good ? up : down, .3) : 1}`,
            filter: good && on ? "drop-shadow(0 0 18px rgba(255,77,45,.9))" : undefined,
          }}>
            <Thumb size={158} down={!good} fill={on ? (good ? C.red : "#8f8a7c") : C.sand} />
          </div>
          <div style={{ ...box(200, 448), ...inkLabel, letterSpacing: -4, fontSize: 88, lineHeight: 1, opacity: on ? 1 : 0 }}>{score}</div>
        </Plate>
      ))}
      <div style={{ ...box(492, 1140, 385), textAlign: "center" }}>
        <Slam t={t} at={yesMan} rotate={-4}><Stamp text="YES-MAN" size={54} /></Slam>
      </div>
      <Foley at={testers} name="whoosh" />
      <Foley at={up} name="ding" />
      <Foley at={yesMan} name="stamp" />
      <Foley at={down} name="thud" />
    </Stage>
  );
}
