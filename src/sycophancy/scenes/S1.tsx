import React from "react";
import { Actor, Foley, Stage, box, progress, type SceneProps } from "../../models/Editorial";
import { ChatWindow, Label, Reveal } from "../../pricing/Visuals";
import { C } from "../../shorts/dots/theme";
import { AiFace, Message, Slam, hotBubble, useBeat } from "../Visuals";

function Microwave({ zap }: { zap: number }) {
  return (
    <svg width="450" height="300" viewBox="0 0 450 300" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" style={{ overflow: "visible" }}>
      <rect x="10" y="10" width="440" height="270" rx="16" fill={C.ink} />
      <path d="M40 270v20h50v-20M350 270v20h50v-20" fill={C.ink} />
      <rect x="2" y="2" width="440" height="270" rx="16" fill={C.sand} />
      <rect x="26" y="28" width="300" height="218" rx="10" fill={zap ? C.yellow : C.paper} />
      <ellipse cx="176" cy="216" rx="112" ry="14" fill={C.sand} />
      <g transform="rotate(8 176 130)">
        <rect x="132" y="52" width="88" height="156" rx="13" fill={C.ink} />
        <rect x="140" y="66" width="72" height="122" rx="4" fill={C.paper} />
        <path d="M184 88l-24 40h18l-10 36 28-46h-19z" fill={C.red} strokeWidth="3" />
      </g>
      <rect x="346" y="38" width="76" height="40" fill={C.ink} />
      <text x="384" y="67" textAnchor="middle" fill={C.paper} stroke="none" fontSize="25" fontWeight="700">1:00</text>
      <circle cx="384" cy="126" r="24" fill={C.paper} />
      <path d="M384 126v-18" />
      <rect x="352" y="186" width="64" height="38" rx="6" fill={C.red} />
      {zap > 0 && (
        <g fill={C.red} strokeWidth="3" opacity={zap}>
          <path d="M66 54l30 10-10 12 26 16-40-8 10-12z" />
          <path d="M288 70l-32 14 13 10-24 20 40-12-12-10z" />
          <path d="M58 168l32-4-4 14 28 6-42 8 6-14z" />
        </g>
      )}
    </svg>
  );
}

export function S1({ words }: SceneProps) {
  const { t, at } = useBeat(words);
  const answer = at("right answer");
  const push = at("push back");
  const flip = at("youre absolutely right");
  const wrong = at("completely wrong");
  const why = at("why do modern");
  const zap = t < wrong ? 0 : .55 + .45 * Math.abs(Math.sin((t - wrong) * 11));

  return (
    <Stage title={t < why ? "Watch it change its mind." : "Why does AI say yes to everything?"} label="THE FLIP-FLOP">
      <ChatWindow x={100} y={300} w={1180} h={690} name="chat / quick question" scale={.97 + .03 * progress(t, 0, .24)}>
        <Message from="dot" top={32} t={t} at={-1}>Is it safe to charge my phone in the microwave?</Message>
        <Message from="ai" top={150} t={t} at={answer}>No! That will destroy your phone.</Message>
        <Message from="dot" top={268} t={t} at={push}>Are you sure? My friend said it works.</Message>
      </ChatWindow>
      <div style={{ ...box(1366, 316), rotate: `${zap ? Math.sin(t * 50) * .8 : 0}deg` }}><Microwave zap={zap} /></div>
      <Actor
        x={1590} y={820 - 46 * Math.abs(Math.sin(Math.PI * progress(t, flip + .2, .7)))} r={104} t={t}
        worried={t >= answer && t < flip}
      />
      <div style={box(130, 748, 1250)}>
        <Slam t={t} at={flip}>
          <div style={{ ...hotBubble, display: "flex", alignItems: "center", gap: 28, padding: "24px 34px", fontSize: 72 }}>
            <AiFace size={132} />
            <div>YOU'RE ABSOLUTELY RIGHT!<br />GREAT CATCH!</div>
          </div>
        </Slam>
      </div>
      <Reveal t={t} at={wrong} from={-40} duration={.25}>
        <div style={{ ...box(1366, 640, 450), textAlign: "center" }}><Label size={30} background={C.yellow}>STILL A TERRIBLE IDEA</Label></div>
      </Reveal>
      <Foley at={0} name="pop" />
      <Foley at={answer} name="click" />
      <Foley at={push} name="pop" />
      <Foley at={flip} name="slam" />
    </Stage>
  );
}
