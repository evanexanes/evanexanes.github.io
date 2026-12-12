# Program name : pages.py
# Description  : Draw the two report pages shown in the Home proof section.
# Author       : Exanes, Evan Prens
# Date Compiled: 2026-12-11
#
# History
# Date          Description                       Programmer name
# 2026-12-11    Initial Implementation            EPPE
#
# Run from the repository root:  python3 art/proof/pages.py
# Needs Chrome or Chromium; set CHROME to its path if it is not found.

import json
import os
import shutil
import subprocess
import tempfile
from glob import glob
from html import escape
from pathlib import Path

from PIL import Image

WIDTH, HEIGHT = 676, 876
ROOT = Path.cwd()


def report():
    """Read the Sample Fix report from the site's own data file."""
    script = "import('./src/data/sampleReport.js').then(m => console.log(JSON.stringify(m.sampleReport)))"
    return json.loads(subprocess.check_output(['node', '-e', script], text=True))


def verdict(name, before, after):
    """Say whether a reading improved; scores go up, times and sizes go down."""
    if before == after:
        return 'same', 'No change'
    number = lambda text: float(text.split()[0].replace(',', ''))
    higher = 'performance' in name or 'Accessibility' in name
    return ('better', 'Better') if (number(after) > number(before)) == higher else ('worse', 'Worse')


def sheet(body, page):
    """Wrap one page body in the shared paper, type and page number."""
    fonts = (ROOT / 'public' / 'fonts').as_uri()
    return f"""<!doctype html><meta charset="utf-8"><style>
    @font-face {{ font-family: PageSerif; src: url("{fonts}/newsreader-latin.woff2"); font-weight: 200 800; }}
    @font-face {{ font-family: PageSans; src: url("{fonts}/ibm-plex-sans-latin.woff2"); font-weight: 100 700; }}
    * {{ margin: 0; padding: 0; box-sizing: border-box; }}
    body {{ width: {WIDTH}px; height: {HEIGHT}px; overflow: hidden; position: relative; background: #FFFFFF; color: #1A1C1E; font: 15px/1.5 PageSans; }}
    h1 {{ font: 500 50px/1.1 PageSerif; }}
    h2 {{ font: 500 34px/1.2 PageSerif; }}
    h3 {{ font: 600 17px/1.4 PageSans; margin: 30px 0 4px; }}
    .pad {{ padding: 42px 48px 0; display: flow-root; }}
    .band {{ background: #2B4D82; color: #FFFFFF; padding: 34px 48px 30px; }}
    .band strong {{ display: block; font: 500 24px/1.3 PageSerif; }}
    .muted {{ color: #55585C; }}
    table {{ width: 100%; border-collapse: collapse; margin-top: 18px; }}
    th, td {{ text-align: left; padding: 10px 12px 10px 0; border-bottom: 1px solid #D8D1C6; vertical-align: top; }}
    th {{ font-weight: 600; }}
    .readings {{ table-layout: fixed; }}
    .readings col:first-child {{ width: 45%; }}
    .readings td {{ white-space: nowrap; }}
    .facts th {{ width: 130px; color: #55585C; font-weight: 500; }}
    .note {{ margin-top: 28px; padding: 18px 20px; background: #F7F5F2; }}
    .better {{ color: #1F6B3F; font-weight: 600; }}
    .worse {{ color: #A11D2E; font-weight: 600; }}
    .same {{ color: #55585C; font-weight: 600; }}
    footer {{ position: absolute; left: 48px; right: 48px; bottom: 26px; display: flex; justify-content: space-between; padding-top: 12px; border-top: 1px solid #D8D1C6; color: #55585C; font-size: 13px; }}
    </style><body>{body}<footer><span>Evan Exanes</span><span>{page}</span></footer></body>"""


def cover(data):
    """Page 1: what was tested, when and with which tools."""
    facts = [
        ('Site', 'My own 4-page practice site for a made-up company'),
        ('Measured', '4 December 2026'),
        ('Tools', 'PageSpeed Insights and Lighthouse 13.6.0'),
        ('Widths', '320 to 1440 px'),
        ('Written by', 'Evan Exanes'),
    ]
    rows = ''.join(f'<tr><th>{escape(a)}</th><td>{escape(b)}</td></tr>' for a, b in facts)
    return sheet(f"""<div class="band"><strong>Evan Exanes</strong>Sample Fix</div>
    <div class="pad"><h1>{escape(data['hero']['title'])}</h1>
    <table class="facts">{rows}</table>
    <p class="note">The old pages were frozen before any change, so both versions can be opened and compared.</p></div>""", 1)


def readings(data):
    """Page 2: every phone reading, with its verdict, then the other fixes."""
    rows = ''
    for name, before, after in data['speed']['phone']:
        kind, word = verdict(name, before, after)
        short = name.replace(' (median of 3)', '').replace(' (1 run)', '').replace(' (LCP)', '').replace(' (TBT)', '')
        short = short.replace(' (Lighthouse and PageSpeed)', ', both tools').replace('PageSpeed Insights', 'PageSpeed')
        rows += f'<tr><th>{escape(short)}</th><td>{before}</td><td>{after}</td><td class="{kind}">{word}</td></tr>'
    menu, description = data['contact']['rows'][3], data['search']['facts'][0]
    other = [
        ('Enquiry button, first screen', data['contact']['rows'][0][1], 'Added'),
        ('Menu button size', menu[1].replace(' x ', ' × '), menu[2].replace(' x ', ' × ').replace(' tap target', '')),
        ('Pages with a description', description[1], description[2]),
    ]
    more = ''.join(f'<tr><th>{escape(a)}</th><td>{escape(b)}</td><td colspan="2">{escape(c)}</td></tr>' for a, b, c in other)
    cols = '<colgroup><col><col style="width:18%"><col style="width:19%"><col></colgroup>'
    return sheet(f"""<div class="pad"><h2>What changed on a phone</h2>
    <p class="muted">Lighthouse is the median of 3 runs. PageSpeed Insights is 1 run each.</p>
    <table class="readings">{cols}<tr><th>Reading</th><th>Before</th><th>After</th><th>Result</th></tr>{rows}</table>
    <h3>Contact path and search</h3><table class="readings">{cols}{more}</table></div>""", 2)


def chrome():
    """Find a headless Chrome: CHROME, the Playwright cache, then the system."""
    cached = sorted(glob(os.path.expanduser('~/.cache/ms-playwright/chromium_headless_shell-*/*/*headless*shell')))
    found = os.environ.get('CHROME') or (cached[-1] if cached else None) or shutil.which('chromium') or shutil.which('google-chrome')
    if not found:
        raise SystemExit('Chrome not found: set the CHROME variable to its path.')
    return found


def draw(html, name):
    """Screenshot one page and save it as WebP."""
    with tempfile.TemporaryDirectory() as folder:
        page, shot = Path(folder, 'page.html'), Path(folder, 'shot.png')
        page.write_text(html, encoding='utf-8')
        subprocess.run([chrome(), '--headless', '--allow-file-access-from-files', '--hide-scrollbars',
                        f'--window-size={WIDTH},{HEIGHT}', '--virtual-time-budget=2000',
                        f'--screenshot={shot}', page.as_uri()], check=True, capture_output=True)
        Image.open(shot).convert('RGB').save(f'public/proof/{name}.webp', quality=90, method=6)


data = report()
draw(cover(data), 'report-page-1')
draw(readings(data), 'report-page-2')
