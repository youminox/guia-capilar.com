#!/usr/bin/env python3
"""
Genera las 4 portadas WebP de los nuevos clusters (en public/img/ambiente/)
y las 200 imágenes únicas de expansión (en public/img/articulos/) usando
gpt-image-2.5-flare vía Supabase (guia-capilar-images), optimizando todas <= 68 KB (< 100 KB).
"""
import concurrent.futures as cf
import json
import pathlib
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import gen_images

CLUSTER_COVERS = {
    "cat-herramientas-termicas-y-accesorios": "Luxury modern bathroom vanity with a sleek digital ionic hair dryer, a matte ceramic flat iron, a 22-momme champagne mulberry silk pillowcase folded neatly and a wooden wide-tooth comb in warm golden morning sunlight",
    "cat-salud-del-cuero-cabelludo-y-caida": "Minimalist trichology flat lay on light travertine stone featuring a frosted glass dropper bottle of peptide scalp serum, a small amber rosemary oil bottle with fresh green rosemary sprigs, a sage-green silicone scalp massager brush and crystal water droplets in soft studio daylight",
    "cat-alisados-keratina-y-tratamientos-de-salon": "Luxury hair salon counter showing a glossy sleek straight honey-blonde hair swatch reflecting mirror shine beside two minimalist sulfate-free amber bottles, a ceramic bowl with pearlescent cream mask and a sleek steam flat iron in soft natural daylight",
    "cat-cabello-rizado-canas-y-etapas": "Warm editorial scene on white marble showing defined bouncy 3B caramel-highlighted curls and a luminous silver-grey hair strand side by side next to a continuous fine-mist spray bottle, a silk scrunchie and an open rich shea butter jar",
}


def run_job(slug, prompt, outdir, force=False):
    final = outdir / f"{slug}.webp"
    if final.exists() and not force:
        return slug, f"skip ({final.stat().st_size // 1024}KB)"
    last = None
    for _ in range(3):
        try:
            b = gen_images.call(slug, prompt)
            sizes = gen_images.save_variants(slug, b, outdir)
            return slug, f"ok {sizes[''] // 1024}KB"
        except Exception as e:
            last = e
    return slug, f"ERROR {last}"


def main():
    amb_dir = ROOT / "public/img/ambiente"
    art_dir = ROOT / "public/img/articulos"
    art_dir.mkdir(parents=True, exist_ok=True)

    tasks = []
    for slug, prompt in CLUSTER_COVERS.items():
        tasks.append((slug, prompt, amb_dir, True))

    plan = json.loads((ROOT / "data/expansion-200-plan.json").read_text("utf-8"))
    for item in plan:
        tasks.append((item["slug"], item["uniqueVisualBrief"], art_dir, False))

    ok_count = 0
    err_count = 0
    with cf.ThreadPoolExecutor(max_workers=8) as ex:
        futs = {ex.submit(run_job, s, p, d, f): (s, d) for s, p, d, f in tasks}
        for i, fut in enumerate(cf.as_completed(futs), 1):
            slug, msg = fut.result()
            if msg.startswith("ERROR"):
                err_count += 1
                print(f"[{i}/{len(tasks)}] {slug}: {msg}", flush=True)
            else:
                ok_count += 1
                if i % 20 == 0 or i == len(tasks) or slug.startswith("cat-"):
                    print(f"[{i}/{len(tasks)}] {slug}: {msg}", flush=True)

    # Update imageUrl in the 200 article JSONs when individual WebP exists
    updated_articles = 0
    for item in plan:
        slug = item["slug"]
        if (art_dir / f"{slug}.webp").exists():
            p = ROOT / "src/content/articles" / f"{slug}.json"
            doc = json.loads(p.read_text("utf-8"))
            doc["imageUrl"] = f"/img/articulos/{slug}.webp"
            p.write_text(json.dumps(doc, ensure_ascii=False, indent=2), "utf-8")
            updated_articles += 1

    print(f"SUMMARY: ok={ok_count}, errors={err_count}, updated_articles={updated_articles}", flush=True)


if __name__ == "__main__":
    main()
