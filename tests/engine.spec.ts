import {test,expect} from '@playwright/test';
import {topicMatches,validFilter,moveWithCollision,walkable,findPath,timeline,signalValue} from '../lib/world-engine';
test('MQTT wildcard matching follows topic levels, including zero-level # matches',()=>{
  expect(topicMatches('studio/+/telemetry','studio/lamp/telemetry')).toBe(true);
  expect(topicMatches('studio/+/telemetry','studio/lamp/extra/telemetry')).toBe(false);
  expect(topicMatches('studio/#','studio')).toBe(true);
  expect(topicMatches('studio/#','studio/sensor/temperature')).toBe(true);
  expect(topicMatches('studio/sensor','studio/sensor/value')).toBe(false);
  expect(validFilter('studio/#/invalid')).toBe(false);expect(validFilter('studio/a+')).toBe(false);expect(validFilter('studio/+/telemetry')).toBe(true);
});
test('collision and pathfinding keep movement inside walkable space',()=>{
  expect(walkable(0,-2.5)).toBe(false);expect(walkable(8,0)).toBe(false);
  const stopped=moveWithCollision({x:0,z:-1.6},0,-.5);expect(stopped.z).toBe(-1.6);
  const path=findPath({x:-.75,z:3.1},{x:1.8,z:-1.2});expect(path.length).toBeGreaterThan(5);expect(path.every(p=>walkable(p.x,p.z))).toBe(true);expect(Math.hypot(path.at(-1)!.x-1.8,path.at(-1)!.z+1.2)).toBeLessThan(.4);
});
test('the timeline is reversible and waveform families differ meaningfully',()=>{
  const middle=timeline(.5);expect(middle.chapter).toBe(5);expect(middle.from.id).toBe(4);expect(timeline(0).from.id).toBe(0);expect(timeline(1).from.id).toBe(9);expect(timeline(.5)).toEqual(middle);
  expect(signalValue(.125,'Sine',1,0)).toBeCloseTo(Math.SQRT1_2);expect(signalValue(.125,'Square',1,0)).toBe(1);expect(signalValue(.125,'Triangle',1,0)).toBeCloseTo(.5);expect(signalValue(0,'Sine',1,90)).toBeCloseTo(1);
});
