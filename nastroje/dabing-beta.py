"""Only lesson text from data.js is synthesized. No pupil data is read."""
import asyncio
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile

import edge_tts

assets = Path('app/assets')
sound = assets / 'zvuk'
sound.mkdir(exist_ok=True)
index = assets / 'js/zvuky.js'
clips = json.loads(index.read_text().split('=', 1)[1].strip().rstrip(';'))
texts = json.loads(subprocess.check_output([
    'node', '-e', "require('fs').writeFileSync(1,JSON.stringify(require('./app/assets/js/data.js').vsechnyZvuky()))"
]))
voice = 'cs-CZ-VlastaNeural'
fallback = []
limit = asyncio.Semaphore(3)


def encode(src, dst):
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-xerror', '-y', '-i', src,
                    '-af', 'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.06,areverse,loudnorm=I=-19:TP=-2:LRA=7',
                    '-ar', '24000', '-ac', '1', '-b:a', '64k', dst], check=True, timeout=20)
    if dst.stat().st_size < 1000:
        raise ValueError('Empty recording')


async def record(key, text):
    if key in clips and (sound / (clips[key] + '.mp3')).is_file():
        return
    name = 'z' + hashlib.md5(('c1edge' + voice + key + text).encode()).hexdigest()[:8]
    async with limit:
        with tempfile.TemporaryDirectory() as folder:
            src = Path(folder) / 'speech.mp3'
            dst = sound / (name + '.mp3')
            try:
                if len(fallback) >= 5:
                    raise RuntimeError('Voice unavailable')
                await asyncio.wait_for(edge_tts.Communicate(text, voice, rate='-8%').save(str(src)), 15)
                await asyncio.to_thread(encode, src, dst)
            except Exception as error:
                print('Fallback', type(error).__name__, key, flush=True)
                fallback.append(key)
                src = Path(folder) / 'speech.wav'
                subprocess.run(['espeak-ng', '-v', 'cs+f3', '-s', '145', '-w', src, '--stdin'],
                               input=text.encode(), check=True, timeout=20)
                await asyncio.to_thread(encode, src, dst)
            clips[key] = name
            print("Recorded", name, flush=True)


async def main():
    await asyncio.gather(*(record(k, v) for k, v in texts.items()))
    mapping = {k: clips[k] for k in texts}
    index.write_text('const ZVUKY=' + json.dumps(mapping, ensure_ascii=False) + ';\n')
    print(f'Offline clips {len(mapping)}, Czech fallback {len(fallback)}')


asyncio.run(main())
