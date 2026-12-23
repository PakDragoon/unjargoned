import React from "react";
import { Composition, Html5Video, Series, Still, staticFile } from "remotion";
import { Voice, type Word } from "../models/Editorial";
import durations from "./durations.json";
import timings from "./words.json";
import { Thumbnail } from "./Thumbnail";
import { S1 } from "./scenes/S1";
import { S2 } from "./scenes/S2";
import { S3 } from "./scenes/S3";
import { S4 } from "./scenes/S4";
import { S5 } from "./scenes/S5";

const STING_FRAMES = 5 * 30;
const scenes = [S1, S2, S3, S4, S5];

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
      <Series.Sequence name="Subscribe" durationInFrames={STING_FRAMES}>
        <Html5Video src={staticFile("models/subscribe.mp4")} />
      </Series.Sequence>
      <Series.Sequence name="Scene 4" durationInFrames={durations[3].frames}>
        <Scene index={3} />
      </Series.Sequence>
      <Series.Sequence name="Scene 5" durationInFrames={durations[4].frames}>
        <Scene index={4} />
      </Series.Sequence>
    </Series>
  );
}

export function Root() {
  return (
    <>
      <Still id="Sycophancy-Thumbnail" component={Thumbnail} width={1280} height={720} />
      <Composition
        id="Sycophancy-Full" component={Full} width={1920} height={1080} fps={30}
        durationInFrames={durations.reduce((total, scene) => total + scene.frames, STING_FRAMES)}
      />
      <Composition
        id="Sycophancy-S1" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 0 }} durationInFrames={durations[0].frames}
      />
      <Composition
        id="Sycophancy-S2" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 1 }} durationInFrames={durations[1].frames}
      />
      <Composition
        id="Sycophancy-S3" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 2 }} durationInFrames={durations[2].frames}
      />
      <Composition
        id="Sycophancy-S4" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 3 }} durationInFrames={durations[3].frames}
      />
      <Composition
        id="Sycophancy-S5" component={Scene} width={1920} height={1080} fps={30}
        defaultProps={{ index: 4 }} durationInFrames={durations[4].frames}
      />
    </>
  );
}
