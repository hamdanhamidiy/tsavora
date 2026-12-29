// node bingkai.mjs  -> out/png/*.png (tembus pandang, frame cepat digambar beberapa kali) + out/N.json
import {openBrowser, renderFrames, selectComposition} from '@remotion/renderer'; import fs from 'fs'; import os from 'os'; import {bundel, opt} from './browser.mjs';
fs.rmSync('out/png', {recursive: true, force: true}); fs.mkdirSync('out/png', {recursive: true}); const T = Date.now();
const serveUrl = await bundel(), br = await openBrowser('chrome', {logLevel: 'error', ...opt()}), c = await selectComposition({serveUrl, id: 'Sampel', puppeteerInstance: br, logLevel: 'error', ...opt()});
fs.writeFileSync('out/N.json', JSON.stringify(c.props.N));
await renderFrames({serveUrl, composition: c, inputProps: c.props, outputDir: 'out/png', imageFormat: 'png', concurrency: os.cpus().length, puppeteerInstance: br, logLevel: 'error', muted: true, onStart: () => {}, onFrameUpdate: () => {}, ...opt()});
console.log(c.durationInFrames, 'gambar', ((Date.now() - T) / 1000).toFixed(0), 'dtk'); process.exit(0);
