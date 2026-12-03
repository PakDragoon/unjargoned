import React from "react";
import { Foley, Stage, Stamp, box, progress, type SceneProps } from "../../../models/Editorial";
import { C } from "../../dots/theme";
import { ChatWindow, Label, Plate, Reveal, Thread, inkLabel, usePricingBeat } from "../../../pricing/Visuals";

export function S2({ words }: SceneProps) {
  const { t, at, end } = usePricingBeat(words);
  const switchAt = at("meanwhile", 7);
  const cacheAt = at("some APIs", 3.5);
  const initial = Math.min(at("reply", .8), .8);
  const scans = [initial, initial + 1.4];
  const cycle = t >= scans[1] ? 1 : 0;
  const scanned = Math.min(1, Math.max(0, (t - scans[cycle]) / 1.05));
  const active = t < cacheAt && scanned > 0 && scanned < 1;
  const stamp = Math.min(end - .3, at("up to ten", 10));
  const lights = progress(t, switchAt + .25, 1.25);

  return (
    <Stage
      short label="TWO PRICING LEVERS"
      title={t < cacheAt ? "The hidden re-read tax." : t < switchAt ? "Cached tokens can cost less." : "Smaller models cost less."}
    >
      {t < switchAt ? (
        <ChatWindow x={83} y={525} w={794} h={694} name="chat / conversation history">
          <div style={box(28, 22, 727)}>
            <Thread count={15} rowHeight={36} scanned={scanned} active={active} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
              <Label size={26} background={t >= initial ? C.red : C.sand}>
                {t >= initial ? `SEND #${16 + cycle}` : "15 PRIOR MESSAGES"}
              </Label>
              {t >= cacheAt ? <Label size={22} background="#b7dfba">CACHE HIT → LOWER INPUT RATE</Label>
                : scanned === 1 && <Label size={26} background="#b7dfba">1 NEW REPLY ✓</Label>}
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
            <div style={{ ...box(122, 1030, 714), textAlign: "center" }}><Stamp text="UP TO 10× CHEAPER" size={52} /></div>
          </Reveal>
        </>
      )}
      {scans.map((start) => (
        <React.Fragment key={start}>
          <Foley at={start} name="whoosh" />
          {[.24, .48, .72, .96].map((offset) => <Foley key={offset} at={start + offset} name="tick" />)}
        </React.Fragment>
      ))}
      <Foley at={stamp} name="stamp" />
    </Stage>
  );
}
