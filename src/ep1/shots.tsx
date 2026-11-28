// Episode 1 shot list: one entry per voice line (episodes/ep1/shots.json). Each shot = a set, a camera glide, the cast.
// Updated for The Great Molasses Flood (1919 Boston) topic.

import React from "react";
import * as THREE from "three";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { CamKeys, Look } from "../engine/Stage";
import { Toon } from "../engine/Toon";
import { Box, Shelter, Snow } from "../engine/kit";
import { Street, Pub, ShelterInside, MapTable, Stamp, Cart, nightLook, pubLook, dayLook, Spot } from "./sets";
import { Horse } from "../engine/Toon";
import { C } from "./cast";

export type Shot = { look: Look; cam: CamKeys; focus: number; Body: React.FC<{ dur: number }> };

const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };

const night = nightLook();
const day = dayLook();
const pub = pubLook();

// Molasses Flood adapted looks (defined explicitly, not via spread, to avoid TS1005)
const floodDay: Look = {
  sky: day.sky,
  fog: "#c07a4e",
  fogNear: 20,
  fogFar: 80,
  sun: { pos: [10, 8, 6], color: "#e4a05a", intensity: 2.8, shadow: 20 },
  hemi: { sky: "#f5d0c0", ground: "#5a3a2a", intensity: 0.9 },
  ambient: 0.12,
  exposure: 1.05,
  aperture: 0.4,
  warm: "#e4a05a",
  cool: "#5a4fd0",
  vignette: 0.5,
  saturation: 0.9,
};
const floodNight: Look = {
  sky: night.sky,
  fog: "#4a3a5a",
  fogNear: 15,
  fogFar: 60,
  sun: { pos: [-10, 15, 10], color: "#c0a0d0", intensity: 1.2, shadow: 20 },
  hemi: { sky: "#7a5a9a", ground: "#3a2a4a", intensity: 0.6 },
  ambient: 0.15,
  exposure: 1.1,
  aperture: 0.5,
  warm: "#e4a05a",
  cool: "#5a4fd0",
  vignette: 0.6,
  saturation: 0.8,
};

const B = (fn: (t: number, dur: number) => React.ReactNode): React.FC<{ dur: number }> => ({ dur }) => { const t = useT(); return <>{fn(t, dur)}</>; };

// ---- Shot 1: Tank bursts, wave chases people down the street ----
const Shot1Body: React.FC<{ dur: number }> = B((t, dur) => (
  <Street day cabs={[{ x: -16 }, { x: 9 }, { x: 16.5 }]}>
    <Toon spec={C.armstrong} pose={{ armR: "hold", prop: "none", eyes: "wide", mouth: "open", look: -1 }} pos={[2, 0, -3]} />
    <Toon spec={C.bobby} pose={{ armL: "point", armR: "up", eyes: "half", mouth: "flat", look: -1 }} pos={[8, 0, 4]} h={1.85} />
    <Horse pos={[2.8, 0, 0]} size={2.6} color="#7a4a2c" />
  </Street>
));

// ---- Shot 2: Warm January day, tank leaned over North End waterfront for months ----
const Shot2Body: React.FC<{ dur: number }> = B((t, dur) => (
  <Street day cabs={[]}>
    <Box size={[30, 20, 30]} pos={[0, 0, -5]} color="#8b5a2e" />
    <Box size={[0.5, 30, 0.5]} pos={[0, 15, -8]} color="#a15c35" />
    <Toon spec={C.gent} pose={{ armR: "hold", prop: "plate", eyes: "sad", mouth: "frown", look: -1 }} pos={[4.5, 0, -2]} />
  </Street>
));

// ---- Shot 3: Steel sides creaked, rivets popped, company didn't notice or care ----
const Shot3Body: React.FC<{ dur: number }> = B((t, dur) => (
  <Street day cabs={[]}>
    <Box size={[20, 12, 8]} pos={[0, 0, -3]} color="#6b3a2a" emissive="#5a2a1a" emissiveIntensity={0.4} />
    <Toon spec={C.keeper} pose={{ armL: "cross", armR: "cross", eyes: "angry", mouth: "flat" }} pos={[3, 0, -2.5]} seed={1} />
    <Toon spec={C.armstrong} pose={{ armL: "hold", prop: "newspaper", eyes: "wide", mouth: "open" }} pos={[-3, 0, -2]} seed={2} />
  </Street>
));

// ---- Shot 4: 25ft wall of brown goo swept down Commercial Street, smashing buildings, knocking firefighters ----
const Shot4Body: React.FC<{ dur: number }> = B((t, dur) => (
  <Street day cabs={[]} shelter={false}>
    <Box size={[25, 5, 5]} pos={[0, 2, -4]} color="#8b4726" emissive="#5a2d1a" emissiveIntensity={0.6} />
    <Toon spec={C.bobby} pose={{ armL: "point", armR: "up", eyes: "wide", mouth: "open" }} pos={[-2, 0, 1]} h={1.8} />
    <Toon spec={C.cabbie1} pose={{ armR: "drink", prop: "mug", eyes: "closed", mouth: "smile" }} pos={[-4, 0, 1.5]} seed={1} />
  </Street>
));

// ---- Shot 5: 21 dead, 150 injured, some molasses-driven half a block through air ----
const Shot5Body: React.FC<{ dur: number }> = B((t, dur) => (
  <Street day cabs={[]} shelter={false} snowFall={false}>
    <Box size={[20, 8, 5]} pos={[0, 1, -3]} color="#a0522d" />
    <Toon spec={C.armstrong} pose={{ armL: "hold", prop: "coin", eyes: "dot", mouth: "smile", propHand: "L" }} pos={[-4, 0, 3]} />
    <Toon spec={C.bobby} pose={{ armL: "point", armR: "hips", eyes: "angry", mouth: "flat" }} pos={[4, 0, 4.5]} h={1.75} />
  </Street>
));

// ---- Shot 6: "You see" - company knew tank was faulty, painted it brown, ignored rivets ----
const Shot6Body: React.FC<{ dur: number }> = B((t, dur) => (
  <Street day cabs={[]}>
    <Toon spec={C.gent} pose={{ armL: "hips", armR: "point", eyes: "happy", mouth: "grin", look: -1 }} pos={[1, 0, 0]} />
    <Toon spec={C.earl} pose={{ armL: "hips", armR: "hips", eyes: "happy", mouth: "smile" }} pos={[-1, 0, 0]} seed={1} />
    <Box size={[10, 3, 3]} pos={[0, 1.5, -2]} color="#8b6a4e" />
  </Street>
));

// ---- Shot 7: Molasses mixed with syrup and debris, rescue crews stuck in the goo ----
const Shot7Body: React.FC<{ dur: number }> = B((t, dur) => (
  <Street day cabs={[]} shelter={false} snowFall={false}>
    <Box size={[30, 10, 8]} pos={[0, 0, -4]} color="#a0522d" />
    <Toon spec={C.cabbie3} pose={{ sit: true, eyes: "sad", mouth: "wavy", shiver: true, armL: "warm", armR: "warm" }} pos={[5, 0, 4.5]} seed={3} h={1.7} />
    <Toon spec={C.bobby} pose={{ armL: "point", armR: "hips", eyes: "half", mouth: "flat" }} pos={[-5, 0, 5]} h={1.85} seed={8} />
  </Street>
));

// ---- Shot 8: Company paid only 35 thousand dollars in fines—less than the cost of one day's molasses ----
const Shot8Body: React.FC<{ dur: number }> = B((t, dur) => (
  <Street day cabs={[{ x: -14 }, { x: 9 }, { x: 16.5 }]}>
    <Toon spec={C.gent} pose={{ armL: "hips", armR: "point", eyes: "happy", mouth: "grin", look: -1 }} pos={[0.85, 0, 0.7]} />
    <Toon spec={C.earl} pose={{ armL: "hips", armR: "hips", eyes: "happy", mouth: "smile" }} pos={[-0.85, 0, 0.7]} seed={4} />
  </Street>
));

export const SHOTS: Record<number, Shot> = {
  1: { look: floodDay, focus: 9, cam: { from: [7, 6.5, 11.3], to: [4.2, 2.3, 7.2], lookFrom: [0, 1.0, -3], lookTo: [0.3, 1.8, -3], fov: 58 }, Body: Shot1Body },
  2: { look: floodDay, focus: 3.6, cam: { from: [7.3, 1.4, -0.6], to: [6.7, 1.5, -1.1], lookFrom: [3.5, 1.55, -2.2], fov: 50 }, Body: Shot2Body },
  3: { look: floodDay, focus: 3.6, cam: { from: [6.7, 1.5, -1.1], to: [6.3, 1.55, -1.5], lookFrom: [3.5, 1.55, -2.2], fov: 50 }, Body: Shot3Body },
  4: { look: floodNight, focus: 13, cam: { from: [-15, 9.5, 9.5], to: [-6.5, 3.4, 8.4], lookFrom: [-2, 1.5, -2], lookTo: [2, 2, 0], fov: 60 }, Body: Shot4Body },
  5: { look: floodNight, focus: 3.3, cam: { from: [-3.0, 1.05, 10.3], to: [-3.5, 1.25, 9.5], lookFrom: [-4.4, 1.85, 6.6], fov: 50 }, Body: Shot5Body },
  6: { look: floodDay, focus: 5.2, cam: { from: [-13, 2.3, 8.4], to: [3.5, 2.3, 8.4], lookFrom: [-7, 1.6, 3.2], lookTo: [9, 1.6, 3.2], fov: 55, ease: "linear" }, Body: Shot6Body },
  7: { look: floodNight, focus: 3.2, cam: { from: [-5.7, 1.55, 7.9], to: [-5.3, 1.7, 7.2], lookFrom: [-2.7, 2.2, 3.4], fov: 54 }, Body: Shot7Body },
  8: { look: floodDay, focus: 4, cam: { from: [5.8, 1.45, 9.4], to: [5.8, 1.6, 8.6], lookFrom: [5.8, 1.75, 5.0], fov: 50 }, Body: Shot8Body },
};