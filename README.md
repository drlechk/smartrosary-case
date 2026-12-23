# Smart Rosary travel case

[Interactive guide and PDF downloads](https://drlechk.github.io/smartrosary-case/) for the rectangular Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Portrait and landscape use the same enclosure. Both orientations need a physical fit check including the microSD card.

Print [base](models/Boden.stl), [lid](models/Deckel.stl) and [latch](models/Lasche.stl) at 100%, or use the [complete plate](models/Reiseetui.3mf). The replacement latch has a 2.15 mm bore with 0.30 mm lead-ins for a 1.75 mm filament pin. The fixed front eyes remain 2.00 mm. Cut approximately 42 mm for the hinge and 33 mm for the latch.

For two colours, split the lid into parts in Bambu Studio and assign the smaller body to white. Alternatively import [shell](models/Deckel-Grundkoerper.stl) and [inlay](models/Mari-Logo.stl) together with the same origin. [Deckel-Bambu.3mf](models/Deckel-Bambu.3mf) is a separate lid-only Bambu Lab A1 project for PETG and a 0.4 mm nozzle. Check the printer, materials and slicing preview before use. Use 0.10 mm layers from 2.20 to 2.40 mm on the lid so the bearing pads stop at 2.30 mm.

## Build the site

Use Node 22+, npm and Poppler (pdftotext). From the repository root run

    npm ci
    npx playwright install chromium
    npm run build
    npm test
    python3 -m http.server 8000 --directory dist

Open http://localhost:8000/. The build generates HTML and two-page A4 PDFs for de, en, es, fr, it, la, pl and pt. The TypeScript generator in scripts/build.ts bundles src/main.ts with esbuild. Each typed language entry in src/guides.ts contains labels, introduction, printing service advice and eight numbered steps. The second step has alternatives for one and two colours. Edit it once for both formats. The visual assets include the Smart Rosary base styles, favicon, landscape and Manrope font (see design/Manrope-LICENSE.txt).

GitHub Actions builds and tests pull requests. A push to main or a manual run on main also deploys the tested dist directory. In repository Settings → Pages select GitHub Actions. Generated files and browser binaries stay out of source control.

## Regenerate geometry

Use Python 3.12. All required CAD inputs are in cad/. From that directory run

    python3.12 -m venv .venv
    .venv/bin/python -m pip install -r requirements.txt
    .venv/bin/python bauen.py
    .venv/bin/python pruefen.py
    .venv/bin/python render.py
    .venv/bin/python render.py --motion

The two rendering commands render the meshes in models/ with VTK and require graphics support. The motion option generates the transparent 6 × 6 WebP sheet for the header. Each 672 × 504 frame uses the actual front and rear pivots. Keep design/case-motion.webp and src/case-motion.ts in sync with the landing page. Reduced motion and failed downloads use the static previews. Run it after updating models/. Keep the alpha channel in the PNGs. The web and PDF layouts provide separate rounded backgrounds. Step six uses align, insert and fold in that order. Inspect the results, then copy the five generated STL files and Reiseetui.3mf into models/. The optional Bambu Studio lid profile is maintained separately. Never replace the profile with a whole-plate export. Repeat the slicer check and physical fit test whenever dimensions change.
