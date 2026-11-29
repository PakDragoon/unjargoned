import React from "react";
import { Foley, Stage, Stamp, box, progress, type SceneProps } from "../../models/Editorial";
import { C } from "../../shorts/dots/theme";
import { ChatWindow, Label, Plate, Reveal, Thread, inkLabel, usePricingBeat } from "../Visuals";

const pieces = ["Ex", "plain", " AI", " pric", "ing", " simp", "ly"];

export function S2({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const cut = at("chop", 3);
  const stamp = Math.max(cut + 1.1, at("roughly", 7));
  const input = at("input tokens going in", 11);
  const output = at("output tokens coming back", 13);
  const thread = at("hidden re-read tax", 15);
  const scans = [at("message twenty-one", 17), at("next follow-up", 25)];
  const cache = at("prompt caching", 30);
  const match = at("beginning of a request", 33);
  const discount = at("cached input tokens", 37);
  const newInput = at("new input", 40);
  const freePlan = at("your chat app", 44);
  const scanLength = 2.2;
  const scanIndex = t >= scans[1] ? 1 : 0;
  const scan = scans[scanIndex];
  const scanned = Math.min(1, Math.max(0, (t - scan) / scanLength));
  const active = scanned > 0 && scanned < 1;
  const sent = t >= scan;
  const feed = progress(t, cut - 1.75, 1.75);

  return (
    <Stage
      title={t < thread ? "Words go in. Tokens come out." : t < cache ? "The hidden re-read tax." : "Cached tokens can cost less."}
      label="METER 1 / TOKENS"
    >
      {t < thread ? (
        <>
          <Plate x={100} y={320} w={1720} h={465} style={{ background: C.sand, overflow: "hidden" }}>
            <div style={{
              ...box(300, 58 + 88 * feed, 1100), textAlign: "center",
              fontSize: 60, fontWeight: 700, opacity: 1 - feed,
              background: C.paper, border: "3px solid", boxShadow: "8px 8px #141414",
              padding: "16px 0", rotate: "-2deg",
            }}>
              Explain AI pricing simply
            </div>
            <div style={{
              ...box(176, 199, 1360), height: 48, background: C.ink,
              border: "8px solid #aca388", borderRadius: 8, boxSizing: "border-box",
              boxShadow: "0 6px #141414",
            }} />
            <div style={{ ...box(0, 264, 1714), display: "flex", gap: 18, justifyContent: "center" }}>
              {pieces.map((piece, index) => {
                const p = progress(t, cut + .115 * index, .4);
                return (
                  <div key={piece} style={{
                    background: C.red, border: "3px solid", boxShadow: "6px 6px #141414",
                    padding: "10px 10px 14px", width: 168, boxSizing: "border-box", opacity: p,
                    translate: `0 ${-54 * (1 - p)}px`, rotate: `${(index - 3) * 1.2}deg`,
                  }}>
                    <div style={{ ...inkLabel, fontSize: 20 }}>0{index + 1}</div>
                    <div style={{ ...inkLabel, fontSize: 37, whiteSpace: "pre" }}>{piece}</div>
                  </div>
                );
              })}
            </div>
          </Plate>
          <Reveal t={t} at={stamp}><div style={box(100, 870)}><Stamp text="1 TOKEN ≈ ¾ WORD" size={35} /></div></Reveal>
          <Reveal t={t} at={input}><div style={box(850, 872)}><Label size={30}>INPUT → YOUR PROMPT</Label></div></Reveal>
          <Reveal t={t} at={output}><div style={box(1317, 872)}><Label size={30}>OUTPUT → AI REPLY</Label></div></Reveal>
        </>
      ) : t < cache ? (
        <>
          <ChatWindow x={100} y={304} w={1005} h={676} name="chat / saved conversation">
            <div style={box(35, 22, 915)}>
              <Thread count={20} rowHeight={26} scanned={scanned} active={active} withPdf />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
                <Label background={sent ? C.red : C.sand}>{sent ? `SEND #${21 + scanIndex}` : "20 PRIOR MESSAGES"}</Label>
                {scanned === 1 && <Label background="#b7dfba">1 NEW REPLY ✓</Label>}
              </div>
            </div>
          </ChatWindow>
          <Plate x={1177} y={385} w={643} h={466} style={{ padding: 38 }}>
            <div style={{ ...inkLabel, color: C.ink }}>CONTEXT SENT AGAIN</div>
            <div style={{ fontSize: 111, fontWeight: 700, lineHeight: 1.15, letterSpacing: -5 }}>
              {String(Math.floor(scanned * 20)).padStart(2, "0")} <span style={{ fontSize: 51 }}>/ 20</span>
            </div>
            <div style={{ height: 22, border: "3px solid", background: C.sand, margin: "20px 0 28px" }}>
              <div style={{ width: `${scanned * 100}%`, height: "100%", background: C.red }} />
            </div>
            <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.2 }}>
              {scanned === 1 ? "The same PDF went back in." : "A follow-up can carry the earlier chat."}
            </div>
          </Plate>
        </>
      ) : (
        <CacheComparison t={t} match={match} discount={discount} newInput={newInput} freePlan={freePlan} />
      )}
      <Foley at={cut} name="click" />
      <Foley at={stamp} name="stamp" />
      {scans.map((start) => (
        <React.Fragment key={start}>
          <Foley at={start} name="whoosh" />
          {Array.from({ length: 5 }, (_, i) => (
            <Foley key={i} at={start + .25 + i * .42} name="tick" />
          ))}
        </React.Fragment>
      ))}
      <Foley at={discount} name="ding" />
    </Stage>
  );
}

function CacheComparison({ t, match, discount, newInput, freePlan }: {
  t: number; match: number; discount: number; newInput: number; freePlan: number;
}) {
  const hit = t >= match;
  return (
    <>
      <Plate x={100} y={340} w={950} h={500} style={{ padding: 42 }}>
        <div style={{ ...inkLabel, marginBottom: 30 }}>TWO REQUESTS, SAME START</div>
        {["FIRST REQUEST", "FOLLOW-UP"].map((label, i) => (
          <div key={label} style={{ marginBottom: 32 }}>
            <div style={{ ...inkLabel, fontSize: 20, marginBottom: 10 }}>{label}</div>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{
                ...inkLabel, flex: 1, background: hit ? "#b7dfba" : C.sand,
                border: "3px solid", padding: "22px 20px", fontSize: 26,
              }}>
                SAME CHAT HISTORY
              </div>
              <div style={{
                ...inkLabel, width: 258, background: i === 1 ? C.red : C.sand,
                border: "3px solid", padding: "22px 16px", fontSize: 24,
              }}>
                {i === 1 ? "NEW QUESTION" : "QUESTION 1"}
              </div>
            </div>
          </div>
        ))}
        {hit && <Label background="#b7dfba">MATCHING START CAN BE REUSED</Label>}
      </Plate>
      <Plate x={1115} y={340} w={705} h={500} style={{ padding: 34 }}>
        <div style={{ ...inkLabel, marginBottom: 22 }}>API BILLING</div>
        {[
          { name: "CACHED INPUT", description: "Lower rate when eligible", start: discount, background: "#b7dfba" },
          { name: "NEW INPUT", description: "Regular input rate", start: newInput, background: C.sand },
          { name: "MODEL REPLY", description: "Output rate", start: newInput + .7, background: C.sand },
        ].map(({ name, description, start, background }) => (
          <div key={name} style={{
            opacity: progress(t, start, .3), display: "flex", alignItems: "center",
            gap: 16, borderTop: "2px solid #141414", padding: "22px 0",
          }}>
            <Label background={background} size={20}>{name}</Label>
            <span style={{ fontSize: 29, fontWeight: 700 }}>{description}</span>
          </div>
        ))}
      </Plate>
      <Reveal t={t} at={freePlan}>
        <div style={{ ...box(100, 889, 1720), textAlign: "center", fontSize: 33, fontWeight: 700 }}>
          Free-plan limits depend on the chat app.
        </div>
      </Reveal>
    </>
  );
}
