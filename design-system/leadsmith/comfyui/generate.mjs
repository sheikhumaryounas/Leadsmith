// Queue a ComfyUI API-format workflow, wait for it, and save the first image.
// usage: node generate.mjs <workflow.json> <out.png> [seed]
// Needs ComfyUI on COMFYUI_URL (default http://127.0.0.1:8188) with sd_turbo.safetensors in models/checkpoints.
import fs from 'node:fs';

const [file, out, seed] = process.argv.slice(2);
const base = process.env.COMFYUI_URL || 'http://127.0.0.1:8188';
const wf = JSON.parse(fs.readFileSync(file, 'utf8'));
delete wf._meta;
if (seed) for (const n of Object.values(wf)) if ('seed' in (n.inputs || {})) n.inputs.seed = +seed;

const t0 = Date.now();
const res = await fetch(`${base}/prompt`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: wf, client_id: 'leadsmith' }) });
const body = await res.json();
if (!res.ok || body.error) { console.error(JSON.stringify(body, null, 2)); process.exit(1); }
const id = body.prompt_id;

for (;;) {
  await new Promise((r) => setTimeout(r, 5000));
  const h = (await (await fetch(`${base}/history/${id}`)).json())[id];
  if (!h) continue;
  if (h.status?.status_str === 'error') { console.error(JSON.stringify(h.status.messages, null, 2)); process.exit(1); }
  const img = Object.values(h.outputs || {}).flatMap((o) => o.images || [])[0];
  if (!img) continue;
  const q = new URLSearchParams({ filename: img.filename, subfolder: img.subfolder, type: img.type });
  fs.writeFileSync(out, Buffer.from(await (await fetch(`${base}/view?${q}`)).arrayBuffer()));
  console.log(`${out}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  break;
}
