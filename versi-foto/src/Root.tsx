import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {DUR, FPS, VH, VW} from './kit';
export const Root: React.FC = () => <Composition id="Main" component={Main} width={VW} height={VH} fps={FPS} durationInFrames={Math.round(DUR * FPS)} />;
