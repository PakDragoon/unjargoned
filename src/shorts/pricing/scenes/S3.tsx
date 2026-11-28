import React from "react";
import { Actor, Foley, Stage, box, progress, type SceneProps } from "../../../models/Editorial";
import { C } from "../../dots/theme";
import { ChatWindow, Label, Thread, inkLabel, usePricingBeat } from "../../../pricing/Visuals";

export function S3({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const tap = Math.max(.7, at("click", 1.4));
  const clear = Math.max(tap + .36, at("fresh", 2.2));
  const hop = progress(t, tap - .55, .55);
  const meter = progress(t, clear, .58);
  const count = Math.round(2380 * (1 - meter));

  return (
    <Stage short title="New topic? New chat." label="THE ONE-CLICK FIX">
      <ChatWindow x={83} y={526} w={794} h={646} name={t >= clear ? "chat / fresh conversation" : "chat / old conversation"}>
        <div style={{ ...box(34, 27), scale: t >= tap && t < tap + .16 ? ".96" : "1" }}>
          <Label background={C.red} size={34}>+ New Chat</Label>
        </div>
        {t < clear ? (
          <div style={box(46, 140, 688)}><Thread count={6} rowHeight={34} scanned={0} active={false} /></div>
        ) : (
          <div style={{
            ...box(46, 139, 692), height: 205, border: "3px dashed #141414",
            display: "grid", placeItems: "center", background: C.paper,
            fontWeight: 700, fontSize: 37, boxSizing: "border-box",
          }}>
            Ready for a new topic
          </div>
        )}
        <div style={{
          ...box(36, 423, 716), display: "flex", alignItems: "center", justifyContent: "space-between",
          background: count === 0 ? "#b7dfba" : C.sand, border: "3px solid", padding: "14px 24px",
          boxSizing: "border-box", ...inkLabel, fontSize: 24,
        }}>
          <span>OLD CONTEXT TOKENS</span>
          <span style={{ fontSize: 57, lineHeight: 1.1 }}>{count.toLocaleString("en-US")}</span>
        </div>
      </ChatWindow>
      <Actor x={537 - 176 * hop} y={726 - 55 * Math.sin(Math.PI * hop)} r={62} t={t} />
      <Foley at={tap} name="click" />
      <Foley at={clear + .45} name="ding" />
    </Stage>
  );
}
