import React from "react";
import { Composition, Series } from "remotion";
import { Voice, type Word } from "../../models/Editorial";
import { Captions } from "../models/Captions";
import durations from "./durations.json";
import timings from "./words.json";
import { S1 } from "./scenes/S1";
import { S2 } from "./scenes/S2";
import { S3 } from "./scenes/S3";
import { S4 } from "./scenes/S4";

const scenes = [S1, S2, S3, S4];

function Scene({ index }: { index: number }) {
  const Content = scenes[index];
  const words = timings[index] as Word[];
  // The caption font draws a straight opening quote backwards.
  const captions = words.map(([word, start, end]): Word => [word.replace(/^"/, "“").replace(/"/g, "”"), start, end]);
  return (
    <>
      <Content words={words} />
      <Voice file={durations[index].file} />
      <Captions words={captions} />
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
    </Series>
  );
}

export function Root() {
  return (
    <>
      <Composition
        id="SycophancyShort-Full" component={Full} width={1080} height={1920} fps={60}
        durationInFrames={durations.reduce((total, scene) => total + scene.frames, 0)}
      />
      <Composition
        id="SycophancyShort-S1" component={Scene} width={1080} height={1920} fps={60}
        defaultProps={{ index: 0 }} durationInFrames={durations[0].frames}
      />
      <Composition
        id="SycophancyShort-S2" component={Scene} width={1080} height={1920} fps={60}
        defaultProps={{ index: 1 }} durationInFrames={durations[1].frames}
      />
      <Composition
        id="SycophancyShort-S3" component={Scene} width={1080} height={1920} fps={60}
        defaultProps={{ index: 2 }} durationInFrames={durations[2].frames}
      />
      <Composition
        id="SycophancyShort-S4" component={Scene} width={1080} height={1920} fps={60}
        defaultProps={{ index: 3 }} durationInFrames={durations[3].frames}
      />
    </>
  );
}
