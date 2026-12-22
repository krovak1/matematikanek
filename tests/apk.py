from concurrent.futures import ThreadPoolExecutor
import json
import subprocess
import sys
import zipfile

with zipfile.ZipFile(sys.argv[1]) as apk:
    for name in ['classes.dex', 'assets/index.html', 'assets/js/app.js', 'assets/js/data.js']:
        assert apk.getinfo(name).file_size > 0, name
    index = apk.read('assets/js/zvuky.js').decode()
    mapping = json.loads(index.split('=', 1)[1].strip().rstrip(';'))
    expected = json.loads(subprocess.check_output([
        'node', '-e', "require('fs').writeFileSync(1,JSON.stringify(require('./app/assets/js/data.js').vsechnyZvuky()))"
    ]))
    missing = expected.keys() - mapping.keys()
    if missing:
        sys.exit(f'Missing {len(missing)} clips. Run python3 nastroje/dabing-beta.py')
    recordings = {}
    for key in expected:
        recordings[key] = data = apk.read('assets/zvuk/' + mapping[key] + '.mp3')
        if len(data) < 1000 or not data.startswith((b'ID3', b'\xff\xfb', b'\xff\xf3', b'\xff\xf2')):
            sys.exit('Bad MP3 ' + key)
    def decode(key):
        audio = recordings[key]
        result = subprocess.run(['ffmpeg', '-v', 'error', '-xerror', '-f', 'mp3', '-i', 'pipe:0',
                                 '-ar', '8000', '-ac', '1', '-f', 's16le', 'pipe:1'],
                                input=audio, capture_output=True, timeout=15)
        if result.returncode or len(result.stdout)<800 or not any(result.stdout):
            raise ValueError(f'Cannot decode {key} {result.stderr[:200]}')

    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(decode, expected))
    print('Decoded all', len(expected), 'offline MP3 files in the signed APK')
