import json, sys, re
import argostranslate.translate as at

src = sys.argv[1] if len(sys.argv) > 1 else '/tmp/strings.json'
out_path = sys.argv[2] if len(sys.argv) > 2 else '/tmp/map.json'
chunk = int(sys.argv[3]) if len(sys.argv) > 3 else 0
chunks = int(sys.argv[4]) if len(sys.argv) > 4 else 1

strings = json.load(open(src, encoding='utf-8'))
mine = [s for i, s in enumerate(strings) if i % chunks == chunk]

langs = at.get_installed_languages()
bg = next(l for l in langs if l.code == 'bg')
en = next(l for l in langs if l.code == 'en')
tr = bg.get_translation(en)

LEAD_RE = re.compile(r'^([^A-Za-zА-Яа-яЁё0-9]+)')
CYR_RE = re.compile(r'[Ѐ-ӿ]')
LAT_RE = re.compile(r'[A-Za-z]')

def _tr(core):
    if len(core) > 800:
        parts = []
        buf = ''
        for piece in core.replace('\n', ' ').split('. '):
            if len(buf) + len(piece) > 700 and buf:
                parts.append(buf); buf = piece
            else:
                buf = (buf + '. ' + piece).strip('. ') if buf else piece
        parts.append(buf)
        return '. '.join(_tr(p) for p in parts if p.strip())
    hyps = tr.hypotheses(core)
    return hyps[0].value if hyps else core

def translate(s):
    lead = s[: len(s) - len(s.lstrip())]
    trail = s[len(s.rstrip()):]
    core = s.strip()
    if not core:
        return s
    try:
        # Move leading symbols (dash, emoji, bullets) out of the text argos sees
        m = LEAD_RE.match(core)
        pre, rest = (m.group(1), core[m.end():]) if m else ('', core)
        t = _tr(rest if rest.strip() else core)
        # Safety: if argos ate the text, keep the original
        if CYR_RE.search(rest if rest.strip() else core) and not LAT_RE.search(t):
            t = _tr(core)
            pre = ''
        if CYR_RE.search(core) and not LAT_RE.search(t) and not CYR_RE.search(pre):
            return s
        return lead + pre + t + trail
    except Exception:
        return s

out = {}
for i, s in enumerate(mine):
    try:
        out[s] = translate(s)
    except Exception:
        out[s] = s
    if i % 200 == 0:
        print(f'[{chunk}] {i}/{len(mine)}', flush=True)

json.dump(out, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False)
print(f'done {len(out)}')
