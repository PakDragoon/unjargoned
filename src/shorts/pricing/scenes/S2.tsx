import React from "react";
import { Foley, Stage, Stamp, box, progress, type SceneProps } from "../../../models/Editorial";
import { C } from "../../dots/theme";
import { ChatWindow, Label, Plate, Reveal, Thread, inkLabel, usePricingBeat } from "../../../pricing/Visuals";

export function S2({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const switchAt = at("meanwhile", 8, 4);
  const initial = Math.max(.45, Math.min(switchAt - 4.5, at("every", 2)));
  const scans = [initial, initial + 2.15];
  const cycle = t >= scans[1] ? 1 : 0;
  const scanned = Math.min(1, Math.max(0, (t - scans[cycle]) / 1.45));
  const active = scanned > 0 && scanned < 1;
  const stamp = Math.min(11.95, at("ten", 11.3, switchAt));
  const lights = progress(t, switchAt + .25, 1.25);

  return (
    <Stage short title={t < switchAt ? "The hidden re-read tax." : "Smaller models cost less."} label="TWO PRICING LEVERS">
      {t < switchAt ? (
        <ChatWindow x={83} y={525} w={794} h={694} name="chat / conversation history">
          <div style={box(28, 22, 727)}>
            <Thread count={15} rowHeight={36} scanned={scanned} active={active} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
              <Label size={26} background={t >= initial ? C.red : C.sand}>
                {t >= initial ? `SEND #${16 + cycle}` : "15 PRIOR MESSAGES"}
              </Label>
              {scanned === 1 && <Label size={26} background="#b7dfba">1 NEW REPLY ✓</Label>}
            </div>
          </div>
        </ChatWindow>
      ) : (
        <>
          <Reveal t={t} at={switchAt}>
            <Plate x={129} y={573} w={700} h={520} style={{ background: C.sand, padding: 40, borderRadius: 22 }}>
              <div style={{ ...inkLabel, fontSize: 29 }}>COMPACT</div>
              <div style={{ fontSize: 72, fontWeight: 700, lineHeight: .98, marginTop: 29 }}>
                DISTILLED<br />STUDENT MODEL
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 23, marginTop: 34 }}>
                <Label size={34}>$</Label>
                {[0, 1, 2].map((i) => (
                  <span key={i} style={{
                    width: 22, height: 22, border: "3px solid", borderRadius: "50%",
                    background: lights > i / 3 ? C.green : C.paper,
                  }} />
                ))}
              </div>
            </Plate>
          </Reveal>
          <Reveal t={t} at={stamp} from={-88} duration={.25}>
            <div style={{ ...box(122, 1030, 714), textAlign: "center" }}><Stamp text="10× CHEAPER" size={62} /></div>
          </Reveal>
        </>
      )}
      {scans.map((start) => (
        <React.Fragment key={start}>
          <Foley at={start} name="whoosh" />
          {[.28, .63, .99, 1.34].map((offset) => <Foley key={offset} at={start + offset} name="tick" />)}
        </React.Fragment>
      ))}
      <Foley at={stamp} name="stamp" />
    </Stage>
  );
}
