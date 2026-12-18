import React from 'react';
import { loadFont } from '@remotion/fonts';
import { Composition, registerRoot, staticFile } from 'remotion';
import { Demo } from './Demo';
import { TOTAL_FRAMES } from './timing';
import './styles.css';

const weights = ['400', '500', '600', '700', '800'];
void Promise.all([
  ...weights.map((weight) =>
    loadFont({ family: 'Poppins', url: staticFile(`fonts/poppins-${weight}.ttf`), weight }),
  ),
  ...['400', '500', '600', '700'].map((weight) =>
    loadFont({ family: 'Lora', url: staticFile(`fonts/lora-${weight}.ttf`), weight }),
  ),
]);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ProductDemo"
    component={Demo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{ showCaptions: true }}
  />
);

registerRoot(RemotionRoot);
