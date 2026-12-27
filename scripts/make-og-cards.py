"""Make one 1200x630 share image per article and case study in public/og/.

Run from the repo root after adding an article or changing a title:
    python3 scripts/make-og-cards.py
"""
import importlib.util
import json
import pathlib
import subprocess
import textwrap

from PIL import ImageDraw, ImageFont

spec = importlib.util.spec_from_file_location("og", "scripts/make-og-image.py")
og = importlib.util.module_from_spec(spec)
spec.loader.exec_module(og)

JS = """
const fs=require('fs');const load=f=>import('data:text/javascript;base64,'+fs.readFileSync(f).toString('base64'));
(async()=>{const {blogPosts}=await load('lib/blog-posts.js');const {caseStudies}=await load('lib/case-study-data.js');
console.log(JSON.stringify([...Object.entries(blogPosts).map(([s,p])=>[s,'ARTICLE',p.title]),
...Object.entries(caseStudies).map(([s,p])=>['case-'+s,'CASE STUDY',p.title.replace(/^Case Study: /,'')])]))})()
"""


def card(slug, label, title):
    img = og.gradient_background()
    d = ImageDraw.Draw(img)
    for size, width in ((60, 27), (52, 31), (46, 36)):
        lines = textwrap.wrap(title, width)
        if len(lines) <= 4:
            break
    font = ImageFont.truetype(og.BOLD, size)
    d.text((70, 80), label, font=ImageFont.truetype(og.BOLD, 24), fill=(72, 205, 235))
    for i, line in enumerate(lines):
        d.text((70, 140 + i * int(size * 1.3)), line, font=font, fill=(240, 244, 255))
    photo, mask = og.rounded_photo("public/images/muhammad-ahsan-ali.webp", 96, 96, 48)
    img.paste(photo, (70, 474), mask)
    d.text((190, 484), "Muhammad Ahsan Ali", font=ImageFont.truetype(og.BOLD, 30), fill=(240, 244, 255))
    d.text((190, 528), "Fractional CTO & Software Architect", font=ImageFont.truetype(og.REG, 24), fill=(173, 198, 255))
    img.save(f"public/og/{slug}.jpg", quality=86, optimize=True)


pathlib.Path("public/og").mkdir(exist_ok=True)
items = json.loads(subprocess.check_output(["node", "-e", JS]))
for item in items:
    card(*item)
print("wrote", len(items), "images")
