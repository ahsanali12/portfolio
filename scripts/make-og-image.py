"""Regenerate public/og-image-v2.png (1200x630 social share image).

Run from the repo root:  python3 scripts/make-og-image.py
Edit the TEXT block below when the headline changes. Needs Pillow and the DejaVu fonts.
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

TEXT = {
    "eyebrow": "12+ YEARS · 100+ CLIENT PROJECTS",
    "name": ["Muhammad", "Ahsan Ali"],
    "role": ["Fractional CTO", "& Software Architect"],
    "focus": "SaaS · Laravel · AI",
    "url": "muhammadahsanali.vercel.app",
}

W, H = 1200, 630
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def gradient_background():
    """Near-black base with a blue glow top-right and a teal glow bottom-left."""
    img = Image.new("RGB", (W, H), (6, 9, 16))
    glow = Image.new("RGB", (W, H), (0, 0, 0))
    g = ImageDraw.Draw(glow)
    g.ellipse((700, -350, 1500, 350), fill=(30, 60, 130))
    g.ellipse((-400, 380, 400, 1000), fill=(14, 70, 80))
    glow = glow.filter(ImageFilter.GaussianBlur(160))
    return Image.blend(img, glow, 0.85)


def rounded_photo(path, box_w, box_h, radius):
    photo = Image.open(path).convert("RGB")
    scale = max(box_w / photo.width, box_h / photo.height)
    photo = photo.resize((int(photo.width * scale), int(photo.height * scale)), Image.LANCZOS)
    left = (photo.width - box_w) // 2
    top = max(0, (photo.height - box_h) // 2 - int(photo.height * 0.02))
    photo = photo.crop((left, top, left + box_w, top + box_h))
    mask = Image.new("L", (box_w, box_h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, box_w - 1, box_h - 1), radius, fill=255)
    return photo, mask


def main():
    img = gradient_background()
    d = ImageDraw.Draw(img)

    # Photo card on the right.
    px, py, pw, ph, r = 706, 101, 428, 428, 36
    photo, mask = rounded_photo("public/images/muhammad-ahsan-ali.webp", pw, ph, r)
    img.paste(photo, (px, py), mask)
    d.rounded_rectangle((px, py, px + pw - 1, py + ph - 1), r, outline=(70, 90, 140), width=2)

    x = 70
    d.text((x, 112), TEXT["eyebrow"], font=ImageFont.truetype(BOLD, 21), fill=(72, 205, 235))
    name_font = ImageFont.truetype(BOLD, 64)
    d.text((x, 162), TEXT["name"][0], font=name_font, fill=(240, 244, 255))
    d.text((x, 238), TEXT["name"][1], font=name_font, fill=(240, 244, 255))
    role_font = ImageFont.truetype(BOLD, 38)
    d.text((x, 342), TEXT["role"][0], font=role_font, fill=(173, 198, 255))
    d.text((x, 394), TEXT["role"][1], font=role_font, fill=(173, 198, 255))
    d.text((x, 470), TEXT["focus"], font=ImageFont.truetype(REG, 24), fill=(200, 208, 222))
    d.text((x, 540), TEXT["url"], font=ImageFont.truetype(REG, 21), fill=(130, 140, 158))

    img.save("public/og-image-v2.png", optimize=True)
    print("wrote public/og-image-v2.png", img.size)


if __name__ == "__main__":
    main()
