import React from "react";
import { Composition, Html5Video, Series, staticFile } from "remotion";
import { Voice, type Word } from "../models/Editorial";
import durations from "./durations.json";
import timings from "./words.json";
import { S1 } from "./scenes/S1";
import { S2 } from "./scenes/S2";
import { PriceTags } from "./scenes/PriceTags";
import { S3 } from "./scenes/S3";
import { S4 } from "./scenes/S4";
import { S5 } from "./scenes/S5";
import { S6 } from "./scenes/S6";

const STING_FRAMES = 5 * 30;
const scenes = [S1, S2, PriceTags, S3, S4, S5, S6];

function Scene({ index }: { index: number }) {
  const Content = scenes[index];
  const words = timings[index] as Word[];
  return (
    <>
      <Content words={words} />
      <Voice file={durations[index].file} />
    </>
  );
}

function Full() {
  return (
    <Series>
      <Series.Sequence name="Scene 1" durationInFrames={durations[0].frames}>
        <Scene index={0} />
      </Series.Sequence>
      <Series.Sequence name="Scene 2" durationInFrames={durations[1].frames}>
        <Scene index={1} />
      </Series.Sequence>
      <Series.Sequence name="Scene 3" durationInFrames={durations[2].frames}>
        <Scene index={2} />
      </Series.Sequence>
      <Series.Sequence name="Scene 4" durationInFrames={durations[3].frames}>
        <Scene index={3} />
      </Series.Sequence>
      <Series.Sequence name="Subscribe" durationInFrames={STING_FRAMES}>
        <Html5Video src={staticFile("models/subscribe.mp4")} />
      </Series.Sequence>
      <Series.Sequence name="Scene 5" durationInFrames={durations[4].frames}>
        <Scene index={4} />
      </Series.Sequence>
      <Series.Sequence name="Scene 6" durationInFrames={durations[5].frames}>
        <Scene index={5} />
      </Series.Sequence>
      <Series.Sequence name="Scene 7" durationInFrames={durations[6].frames}>
        <Scene index={6} />
      </Series.Sequence>
    </Series>
  );
}

export function Root() {
  return (
    <>
      <Composition
        id="Pricing-Full" component={Full} width={1920} height={1080} fps={30}
        durationInFrames={durations.reduce((total, scene) => total + scene.frames, STING_FRAMES)}
      />
      <Composition
        id="Pricing-S1" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 0 }} durationInFrames={durations[0].frames}
      />
      <Composition
        id="Pricing-S2" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 1 }} durationInFrames={durations[1].frames}
      />
      <Composition
        id="Pricing-S3" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 2 }} durationInFrames={durations[2].frames}
      />
      <Composition
        id="Pricing-S4" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 3 }} durationInFrames={durations[3].frames}
      />
      <Composition
        id="Pricing-S5" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 4 }} durationInFrames={durations[4].frames}
      />
      <Composition
        id="Pricing-S6" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 5 }} durationInFrames={durations[5].frames}
      />
      <Composition
        id="Pricing-S7" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 6 }} durationInFrames={durations[6].frames}
      />
    </>
  );
}
