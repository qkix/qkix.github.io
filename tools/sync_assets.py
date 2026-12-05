#!/usr/bin/env python3
"""Copies the games' art, trailers and privacy policies into the site (run from the repo root):

    python3 tools/sync_assets.py [path/to/arcade]      # default: ../arcade

The games live in private repos (cloned under arcade/), so everything the site shows is copied
here and committed: public/img (diorama sprites, the pixel font), public/<game>/ (icon, feature
graphic, store screenshots), public/video (trailers + posters), src/content/privacy (the policies'
source text, the games' docs/privacy-policy.md). Pixel art is only ever scaled by whole numbers.
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ARCADE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "arcade"
PUB = ROOT / "public"

# game -> store screenshots shown on its page (store/screenshots/<lang>/<name>.png, en at the top)
SHOTS = {
    "hoplow": ["2_run", "3_fox", "8_wardrobe", "6_calendar", "5_win"],
    "inchway": ["13_race_ghost", "3_warning", "7_winter", "9_city", "10_garage"],
    "brick-tanks": ["1_campaign", "2_battle", "3_desert", "6_boss", "5_night"],
    "gloomdeep": ["2_dig", "10_dark", "6_workings", "8_forge", "9_guide"],
    "crosswoven": ["2_board", "4_solved", "5_sampler", "1_menu", "6_big"],
    "layerfall": ["1_menu", "2_play", "3_clear", "7_hold", "4_chaos"],
    "windlayers": ["1_menu", "2_wind", "3_deliver", "4_night", "6_album"],
    "koiswirl": ["1_menu", "2_play", "3_heron", "5_end", "6_achievements"],
    "swashline": ["1_menu", "4_tide", "3_find", "5_result", "6_finds"],
    "sixlineup": ["1_title", "3_toss_after_lineup", "4_caught_ask", "6_getaway", "8_paper_closed"],
}
LANGS = ["en", "pl"]

# the home page's diorama: site name -> game sprite
H, I, B = "hoplow/assets/sprites/", "inchway/assets/sprites/", "brick-tanks/assets/sprites/"
G, C = "gloomdeep/assets/sprites/", "crosswoven/assets/sprites/"
SPRITES = {
    "grass": H + "outer_meadow.png", "flowers0": H + "flowers_meadow_0.png", "flowers1": H + "flowers_meadow_1.png",
    "carrot": H + "carrot.png", "shadow": H + "shadow.png", "sparkle0": H + "sparkle_0.png",
    "sparkle": H + "sparkle_1.png", "heart": H + "heart.png",
    "bfly0": H + "butterfly_1_0.png", "bfly1": H + "butterfly_1_1.png",
    **{f"tree{i}": H + f"tree_meadow_{i}.png" for i in range(4)},
    **{f"bunny_{d}_{f}": H + f"bunny_white_{d}_{f}.png"
       for d in ("side", "left", "down") for f in ("idle0", "idle1", "hop", "blink")},
    **{f"friend_{d}_{f}": H + f"friend_grey_{d}_{f}.png"
       for d, fs in (("side", ("idle0", "hop")), ("left", ("idle0", "hop")),
                     ("down", ("idle0", "idle1", "blink", "wave0", "wave1"))) for f in fs},
    "player": I + "player_gold.png",
    **{f"car{i}": I + f"car_{c}.png" for i, c in enumerate(["white", "yellow", "green", "black"])},
    "brick": B + "brick.png", "bush": B + "trees.png", "tank": B + "tank_player.png",
    "earth": B + "ground.png", "brickfront": B + "brick_front.png",
    "mfloor": G + "ground_galleries.png", "mwall": G + "wall_galleries.png",
    **{f"torch{i}": G + f"wall_torch_{i}.png" for i in range(3)}, "glow": G + "glow_torch.png",
    **{f"gem{i}": G + f"gem_{i}.png" for i in range(3)}, "rock": G + "pick_rock.png",
    "rockshadow": G + "shadow_pick_rock.png", "dshadow": G + "shadow.png", "crystals": G + "prop_galleries_crystals_3.png",
    **{f"dwarf_{d}_run{i}": G + f"dwarf_{d}_run{i}.png" for d in ("side", "left", "up", "down") for i in range(4)},
    **{f"dwarf_down_idle{i}": G + f"dwarf_down_idle{i}.png" for i in range(4)},
    "table": C + "table.png", "cat0": C + "cat_sleep_0.png", "cat1": C + "cat_sleep_1.png",
    "spool": C + "spool_red.png", "yarn": C + "yarn_ball_0.png", "thimble": C + "thimble.png",
}


def diorama_road():
    """Inchway's classic road tile cut down to two lanes for the diorama (70x32): the left barrier,
    shoulder and lane 0 (tile columns 13-46) next to the lane line, lane 4, shoulder and right barrier
    (131-166). Lane centres at x 21 and 49 (diorama.js ROAD_LANES)."""
    tile = Image.open(ARCADE / "inchway/assets/sprites/road_tile_classic_0.png").convert("RGBA")
    out = Image.new("RGBA", (70, 32))
    out.paste(tile.crop((13, 0, 47, 32)), (0, 0))
    out.paste(tile.crop((131, 0, 167, 32)), (34, 0))
    return out


def save(im, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "PNG", optimize=True)


def scaled(src, width):
    """Nearest-neighbour to `width` (store art is a whole multiple of the game's pixels)."""
    im = Image.open(src).convert("RGBA")
    return im.resize((width, round(im.height * width / im.width)), Image.NEAREST)


def animated(src, width, path):
    """An APNG, nearest-neighbour to `width` frame by frame, its timing kept (the card's art moves)."""
    im = Image.open(src)
    frames, durs = [], []
    for i in range(im.n_frames):
        im.seek(i)
        fr = im.convert("RGB")
        frames.append(fr.resize((width, round(fr.height * width / fr.width)), Image.NEAREST))
        durs.append(im.info.get("duration", 100))
    path.parent.mkdir(parents=True, exist_ok=True)
    frames[0].save(path, save_all=True, append_images=frames[1:], duration=durs, loop=0, optimize=True)


def policy(game):
    """docs/privacy-policy.md -> frontmatter (title, updated) + the body from the first section."""
    md = (ARCADE / game / "docs" / "privacy-policy.md").read_text(encoding="utf-8")
    title = re.search(r"^# (.+)$", md, re.M).group(1).strip()
    updated = re.search(r"^_Last updated: ([^(_]+)", md, re.M).group(1).strip()   # the date, not "(what changed)"
    body = md[md.index("\n", md.index("_Last updated")) + 1:].strip() + "\n"
    out = ROOT / "src" / "content" / "privacy" / f"{game}.md"
    out.write_text(f"---\ntitle: \"{title}\"\nupdated: \"{updated}\"\n---\n\n{body}", encoding="utf-8")


def video(game, lang):
    """build/trailer/trailer_<lang>.mp4 (1920x1080, make_trailer.py; Inchway: build/reels/trailer.mp4,
    English only) -> the web copy + a poster. Kept at 1920x1080 (5 Dec 2026): a 1280x720 copy scales the x3 pixel art by
    2/3 and smears every pixel; x264 crf 16 -tune animation keeps the pixels' edges and colors."""
    src = ARCADE / game / "build" / "trailer" / f"trailer_{lang}.mp4"
    if not src.exists() and lang == "en":
        src = ARCADE / game / "build" / "reels" / "trailer.mp4"
    out = PUB / "video" / f"{game}_{lang}.mp4"
    if not src.exists():
        return out.exists()
    out.parent.mkdir(parents=True, exist_ok=True)
    ff = ["ffmpeg", "-loglevel", "error", "-y"]
    subprocess.run(ff + ["-i", str(src), "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-tune", "animation",
                         "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(out)], check=True)
    subprocess.run(ff + ["-ss", "1", "-i", str(out), "-frames:v", "1", "-q:v", "3",
                         str(out.with_suffix(".jpg"))], check=True)
    return True


def main():
    if not (ARCADE / "hoplow").exists():
        sys.exit(f"no games under {ARCADE} - pass the arcade folder")
    for name, src in SPRITES.items():
        save(Image.open(ARCADE / src).convert("RGBA"), PUB / "img" / "sprites" / f"{name}.png")
    save(diorama_road(), PUB / "img" / "sprites" / "road.png")
    (PUB / "fonts").mkdir(parents=True, exist_ok=True)
    shutil.copy(ARCADE / "inchway" / "assets" / "fonts" / "QkixPixel.ttf", PUB / "fonts" / "QkixPixel.ttf")
    for game, names in SHOTS.items():
        store = ARCADE / game / "store"
        save(scaled(store / "icon_512.png", 256), PUB / game / "icon.png")
        anim = store / "feature_anim.png"                 # an APNG (Layerfall's logo plays): every frame scaled
        if anim.exists():
            animated(anim, 768, PUB / game / "feature.png")
        else:
            save(scaled(store / "feature_graphic.png", 1024), PUB / game / "feature.png")
        for lang in LANGS:
            folder = store / "screenshots" / ("" if lang == "en" else lang)
            for n in names:
                if (folder / f"{n}.png").exists():
                    save(scaled(folder / f"{n}.png", 360), PUB / game / "shots" / lang / f"{n}.png")
            if not video(game, lang) and lang == "en":
                print(f"warning: no trailer for {game} (build/trailer/trailer_en.mp4)")
        thumb = ARCADE / game / "build" / "thumbnail.png"     # the YouTube trailer's thumbnail (tools/make_thumbnail.py)
        if thumb.exists():
            shutil.copy(thumb, PUB / "video" / f"{game}_thumb.png")
        policy(game)
    print("OK")


if __name__ == "__main__":
    main()
