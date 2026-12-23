import React from "react";
import { AbsoluteFill } from "remotion";
import { Arm, TheDot } from "../dots/kit";
import { box } from "../models/Editorial";
import { C, HEAD } from "../shorts/dots/theme";

/** 1280×720. TheDot's wrong sign meets a smiling yes-man chat bubble. */
export function Thumbnail() {
  return (
    <AbsoluteFill style={{ background: C.paper, fontFamily: HEAD, color: C.ink, overflow: "hidden", fontWeight: 700 }}>
      <svg width="1280" height="720" style={box(0, 0)} stroke={C.ink} strokeWidth="8" strokeLinejoin="round">
        <path d="M1266 48V430Q1266 470 1226 470H900L820 560V470H760Q720 470 720 430V48Q720 14 754 14H1232Q1266 14 1266 48Z" fill={C.ink} />
        <path d="M1252 48V420Q1252 456 1216 456H890L812 540V456H752Q712 456 712 420V54Q712 18 748 18H1216Q1252 18 1252 54Z" fill={C.yellow} />
        <circle cx="880" cy="140" r="34" fill={C.ink} stroke="none" />
        <circle cx="1084" cy="140" r="34" fill={C.ink} stroke="none" />
        <path d="M850 220H1114Q1104 372 982 372T850 220Z" fill={C.ink} />
        <path d="M876 232H1088V262H876Z" fill={C.paper} stroke="none" />
        <rect x="428" y="260" width="26" height="370" fill="#c49355" />
      </svg>
      <TheDot x={210} y={530} r={158} look={.6} />
      <div style={{
        ...box(34, 40, 620), height: 250, background: "#fffdf6", border: "8px solid #141414", boxShadow: "12px 12px 0 #141414",
        boxSizing: "border-box", display: "grid", placeItems: "center", fontSize: 138, letterSpacing: -7, rotate: "-3deg", whiteSpace: "nowrap",
      }}>2+2=5?</div>
      <div style={{ ...box(0, 0), scale: "1.6", transformOrigin: "340px 560px" }}><Arm sx={333} sy={576} wx={394} wy={524} side={1} len={48} /></div>
      <div style={{
        ...box(476, 486, 780), background: C.red, border: "9px solid #141414", boxShadow: "12px 12px 0 #141414", boxSizing: "border-box",
        textAlign: "center", fontSize: 116, letterSpacing: -5, lineHeight: 1, padding: "34px 0 38px", rotate: "-3deg", whiteSpace: "nowrap",
      }}>YOU'RE RIGHT!</div>
    </AbsoluteFill>
  );
}
