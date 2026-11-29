import React from "react";
import { Foley, Stage, Stamp, box, progress, type SceneProps } from "../../models/Editorial";
import { C } from "../../shorts/dots/theme";
import { Label, Pdf, Plate, Reveal, inkLabel, usePricingBeat } from "../Visuals";

const GREEN = "#b7dfba";
const GREY = "#c9c4b6";

// Three price tags (input 1x, output 5x, cached ~0.1x), then how a cache hit,
// its expiry and a one-word change decide which price a follow-up pays.
export function PriceTags({ words }: SceneProps) {
  const { t, at } = usePricingBeat(words);
  const list = at("on a typical", 2.7);
  const output = at("output tokens cost", 4.2);
  const five = at("five times", 5.8);
  const harder = at("writing is harder", 7.1);
  const cached = at("cached tokens here", 13.3);
  const how = at("how caching works", 14.6);
  const send = at("first time you send", 16.3);
  const notes = at("keeps its notes", 20.3);
  const chef = at("like a chef", 21.6);
  const fee = at("some providers charge", 24.2);
  const follow = at("send a follow-up", 27.7);
  const skip = at("skips the re-read", 31.4);
  const tenth = at("a tenth", 35.0);
  const expire = at("expire", 39.0);
  const wait = at("wait longer", 41.8);
  const change = at("change even one word", 43.0);
  const full = at("pay full price", 45.4);
  const freePlan = at("your chat app", 49.0);

  const title = t < how ? "Three prices, not one." : t < expire ? "How cached tokens work." : "Cached notes expire.";
  return (
    <Stage title={title} label="METER 1 / PRICE TAGS">
      {t < how ? (
        <Tags t={t} list={list} output={output} five={five} harder={harder} cached={cached} />
      ) : (
        <Cache t={t} {...{ send, notes, chef, fee, follow, skip, tenth, expire, wait, change, full, freePlan }} />
      )}
      <Foley at={list} name="pop" />
      <Foley at={output} name="whoosh" />
      <Foley at={five} name="stamp" />
      <Foley at={cached} name="ding" />
      <Foley at={send} name="whoosh" />
      <Foley at={notes} name="click" />
      <Foley at={follow} name="whoosh" />
      <Foley at={skip} name="ding" />
      <Foley at={expire} name="tick" />
      <Foley at={wait} name="thud" />
      <Foley at={change} name="click" />
      <Foley at={full} name="slam" />
    </Stage>
  );
}

function Tags({ t, list, output, five, harder, cached }: {
  t: number; list: number; output: number; five: number; harder: number; cached: number;
}) {
  const unit = 70;
  const bars = [
    { name: "INPUT", note: "what you send", x: 1, start: list, color: C.sand, tag: "1×" },
    { name: "OUTPUT", note: "what it writes", x: 5, start: output, color: C.red, tag: "≈ 5×" },
    { name: "CACHED INPUT", note: "re-sent, already read", x: .1, start: cached, color: GREEN, tag: "≈ 0.1×" },
  ];
  return (
    <>
      <Plate x={100} y={318} w={1720} h={600} style={{ background: C.sand }}>
        <div style={{ ...box(40, 30), ...inkLabel }}>PRICE PER TOKEN</div>
        <div style={{ ...box(40, 470, 1640), borderTop: "4px solid #141414" }} />
        {bars.map(({ name, note, x, start, color, tag }, i) => {
          const grow = progress(t, start, .7);
          const height = Math.max(10, unit * x * grow);
          return (
            <div key={name} style={{ opacity: progress(t, start, .25) }}>
              <div style={{
                ...box(150 + i * 540, 470 - height, 300), height, background: color,
                border: "3px solid #141414", boxShadow: "6px 6px #141414", boxSizing: "border-box",
              }} />
              <div style={{ ...box(150 + i * 540, 410 - height, 300), textAlign: "center", fontSize: 52, fontWeight: 700 }}>
                {tag}
              </div>
              <div style={{ ...box(150 + i * 540, 488, 300), textAlign: "center" }}>
                <Label background={color} size={26}>{name}</Label>
                <div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>{note}</div>
              </div>
            </div>
          );
        })}
      </Plate>
      <Reveal t={t} at={five}><div style={box(1290, 380)}><Stamp text="OUTPUT ≈ 5× INPUT" size={32} /></div></Reveal>
      <Reveal t={t} at={harder}>
        <div style={{ ...box(100, 950, 1720), textAlign: "center", fontSize: 36, fontWeight: 700 }}>
          Writing is harder work than reading.
        </div>
      </Reveal>
    </>
  );
}

function Cache({ t, send, notes, chef, fee, follow, skip, tenth, expire, wait, change, full, freePlan }: Record<string, number>) {
  const pdfIn = progress(t, send, .4);
  const read = progress(t, send + .3, notes - send - .3);
  const expired = progress(t, wait, .5);
  const miss = t >= change;
  const hit = t >= skip && !miss;
  // Countdown from 5:00 to 0:00 while the voice says "wait longer".
  const left = 300 * (1 - progress(t, expire + .6, wait - expire));
  const clock = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, "0")}`;
  const notesColor = expired > .5 ? GREY : GREEN;
  const bad = miss || expired > .5 || t >= full;
  return (
    <>
      {/* Left: the provider reads the PDF once and keeps notes. */}
      <Plate x={100} y={318} w={960} h={600} style={{ padding: 0 }}>
        <div style={{ ...box(36, 28), ...inkLabel }}>PROVIDER</div>
        <div style={{ ...box(110, 100), opacity: pdfIn, translate: `${-40 * (1 - pdfIn)}px 0` }}>
          <Pdf width={150} />
          {read > 0 && read < 1 && (
            <div style={{ ...box(-12, 10 + 150 * read, 174), height: 6, background: C.yellow, border: "2px solid #141414" }} />
          )}
        </div>
        <div style={{ ...box(36, 300, 380), fontSize: 30, fontWeight: 700, opacity: pdfIn }}>
          {read < 1 ? `Reading page ${Math.max(1, Math.round(50 * read))} of 50` : "Read all 50 pages once"}
        </div>
        <div style={{ ...box(330, 150), fontSize: 64, fontWeight: 700, opacity: progress(t, notes, .3) }}>→</div>
        <Reveal t={t} at={notes} from={20}>
          <div style={{
            ...box(470, 90, 440), height: 230, background: notesColor, border: "3px solid #141414",
            boxShadow: "6px 6px #141414", padding: "22px 26px", boxSizing: "border-box",
          }}>
            <div style={{ ...inkLabel, fontSize: 26 }}>SAVED NOTES</div>
            {[88, 70, 80, 56].map((w) => (
              <div key={w} style={{ width: `${w}%`, height: 6, background: C.ink, opacity: .7, marginTop: 20 }} />
            ))}
            {expired > 0 && (
              <div style={{
                ...box(120, 70), opacity: expired, rotate: "-8deg", ...inkLabel, fontSize: 38,
                color: C.red, border: `5px solid ${C.red}`, padding: "4px 14px", background: C.paper,
              }}>EXPIRED</div>
            )}
          </div>
          <div style={{ ...box(770, 40) }}>
            <Label background={t >= expire ? C.yellow : C.paper} size={26}>⏱ {t >= expire ? clock : "5:00"}</Label>
          </div>
        </Reveal>
        <Reveal t={t} at={chef} from={20}>
          <div style={{ ...box(470, 350, 440), display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{
              width: 170, height: 96, background: "#d8b98a", border: "3px solid #141414", borderRadius: 10,
              display: "flex", flexWrap: "wrap", gap: 6, padding: 12, boxSizing: "border-box", alignContent: "center",
            }}>
              {["#e0553a", "#5fa04e", "#f0a63a", "#e0553a", "#5fa04e", "#f0a63a", "#5fa04e", "#e0553a"].map((c, i) => (
                <div key={i} style={{ width: 26, height: 26, background: c, border: "2px solid #141414" }} />
              ))}
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2 }}>Prep already done</div>
          </div>
        </Reveal>
        <Reveal t={t} at={fee} from={16}>
          <div style={box(36, 480)}><Label size={24}>FIRST SAVE: SOMETIMES A SMALL ONE-TIME FEE</Label></div>
        </Reveal>
      </Plate>

      {/* Right: the follow-up request and the price it pays. */}
      <Reveal t={t} at={follow} from={30}>
        <Plate x={1110} y={318} w={710} h={600} style={{ padding: 0 }}>
          <div style={{ ...box(36, 28), ...inkLabel }}>YOUR FOLLOW-UP</div>
          <div style={{ ...box(36, 90, 640), display: "flex", gap: 12 }}>
            <div style={{
              flex: 1, border: "3px solid #141414", padding: "18px 16px", fontSize: 25, fontWeight: 700,
              background: miss || expired > .5 ? C.sand : hit ? GREEN : C.paper,
            }}>
              PDF + chat so far{miss && <> <span style={{ background: C.red, padding: "0 6px" }}>edited</span></>}
            </div>
            <div style={{ width: 170, border: "3px solid #141414", padding: "18px 12px", fontSize: 25, fontWeight: 700, background: C.yellow }}>
              New question
            </div>
          </div>
          <div style={{ ...box(36, 200, 640), fontSize: 30, fontWeight: 700 }}>
            {miss ? "Start changed → no match" : expired > .5 ? "Notes gone → read it all again" : "Same start → matches the notes"}
          </div>
          {t >= skip && (
            <div style={{ ...box(36, 290, 640), textAlign: "center" }}>
              <div style={{
                display: "inline-block", ...inkLabel, fontSize: 64, padding: "16px 34px",
                border: "4px solid #141414", boxShadow: "8px 8px #141414",
                background: bad ? C.red : GREEN, scale: `${1 + .08 * (1 - progress(t, bad ? Math.min(wait, change) : skip, .3))}`,
              }}>
                {bad ? "FULL PRICE" : "CACHE HIT"}
              </div>
              <div style={{ fontSize: 34, fontWeight: 700, marginTop: 26, opacity: progress(t, tenth, .3) }}>
                {bad ? "Like your very first message" : "Cached part ≈ 1/10 of the price"}
              </div>
            </div>
          )}
        </Plate>
      </Reveal>
      <Reveal t={t} at={freePlan}>
        <div style={{ ...box(100, 960, 1720), textAlign: "center", fontSize: 33, fontWeight: 700 }}>
          Free-plan limits depend on the chat app.
        </div>
      </Reveal>
    </>
  );
}
