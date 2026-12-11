# Meeguri Atelier ♡ — GitHub Pages website starter

**Three linked working pages**: `event-diary.html` (イベント履歴), `report-editor.html` (ミーグリレポ), and `ranking.html` (累積ランキング), plus `index.html` as a mobile home page. Built from Meeguri Chronicle V2.5, including dense-date zoom, circular avatar fixes, imported-profile galleries, and automatic event→artist linking.

## 1. Where to put your JSON files

> **This ZIP intentionally contains NO person or template JSON files.** Add your own existing JSONs into these directories after unzipping (keep the directories and all files in the ZIP):

| Path in repository | Upload |
| --- | --- |
| `data/templates/` | `Nogizaka.template.json`, `Sakurazaka.template.json`, `Hinatazaka.template.json` or other full Meeguri template JSONs |
| `data/people/nogizaka/` | Every 乃木坂46 `.person.json` file |
| `data/people/sakurazaka/` | Every 櫻坂46 `.person.json` file |
| `data/people/hinatazaka/` | Every 日向坂46 `.person.json` file |
| `data/people/others/` | `.person.json` files not in the three groups |

Use the **individual** `.person.json` files extracted from the ZIP packs, not the ZIP packs themselves. File names can contain Japanese characters and spaces. Avoid duplicate filenames within the same folder.

## 2. Publish on GitHub Pages (recommended, automatic JSON discovery)

1. Unzip `Meeguri_Atelier_GitHub_Pages.zip`. The **contents of the extracted `meeguri_pages_ready` folder** are the repository root. `index.html`, `.github/`, `assets/`, `data/`, and `scripts/` must all be at the top level — do not nest the entire folder inside another folder.
2. Put the person and template JSON files in the paths above. You may also add them in a later GitHub commit.
3. Create a GitHub repository, e.g. `meeguri-atelier`. Upload the extracted folder's **contents**. You can drag files/folders into GitHub **Add file → Upload files**, or use GitHub Desktop / Git:

   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial Meeguri Atelier website"
   git remote add origin https://github.com/YOUR-USERNAME/meeguri-atelier.git
   git push -u origin main
   ```

   If a repository already has a `main` branch, simply add these files and commit. Make sure **hidden folder `.github/workflows/` is included**.
4. In the repository open **Settings → Pages → Build and deployment → Source: GitHub Actions**. Push a change to `main` or run the *Publish Meeguri Atelier to GitHub Pages* action under **Actions → Run workflow**.
5. The workflow runs `python3 scripts/generate_catalog.py` to discover JSON files and publish the site. URL: `https://YOUR-USERNAME.github.io/meeguri-atelier/`.

**After adding new JSONs:** commit/push them to `main`. The workflow rebuilds the catalog automatically; no editing of source code or catalog is required. Do **not** edit `data/catalog.js` manually; it is regenerated on each deployment. Existing unmodified JSON files remain unchanged.

If you use **Deploy from a branch** rather than **GitHub Actions**, the initial empty `data/catalog.js` has no entries. The site can attempt GitHub public API directory discovery, but the recommended method for reliable automatic loading is the included **GitHub Actions** workflow.

## 3. Using the site from a phone

- Open `index.html` via your GitHub Pages URL. Navigate between the diary, report editor, and ranking using the shared top navigation.
- The app automatically loads person JSONs found in the generated catalog into the local profile library. On a first visit with many photos, this may use significant data and time. Later visits reuse local IndexedDB profile data. **⇄ 人物を更新** refreshes files explicitly.
- On the report page, click the group template button in **Repository Library** (or import a template manually). Templates with embedded fonts may be large; use Wi-Fi when possible.
- Record an event in the diary, select it from the report's calendar, write the dialogues, then tap **PNG 出力**. For a ranking PNG, use **Chart PNG** on the ranking page. iPhone Safari may save downloads in **Files → Downloads** rather than Photos; open the image in Files and use Share → Save Image if needed.
- The active report draft (without copying the template) is saved locally in IndexedDB as you edit it, along with the selected template *path*. Manually uploaded templates can also be stored locally. History and imported profiles are stored by the original app in IndexedDB; pages on the same origin share this browser storage.
- Back up **履歴 JSON 保存** and **レポート JSON 保存** regularly. **History and report edits are NOT automatically uploaded to GitHub and NOT synchronized between phones or computers.** Private browsing, storage clearing, or switching browsers can lose unsaved local records.

## 4. Important limitations and privacy

- GitHub Pages is a **static website**. The site can read repository JSONs, but it cannot write new private event logs back to the repository without additional authentication/service infrastructure.
- JSONs, member photos, and embedded font files committed to a **public repository** are publicly accessible. Confirm copyright and font redistribution permissions. Do **not** commit private event histories or personal images you do not wish to publish. Some GitHub Pages configurations can serve publicly even if the repository is private.
- The app automatically loads **person JSON files**, not ZIP files at build-time. In-app batch ZIP import remains available if you prefer to import manually.
- Large photo/font templates can strain mobile memory; use an up-to-date Safari or Chromium-based browser and reduce image sizes if needed.
- The legacy `ranking_bloom(1).html` was a *manual ordinal-ranking* tool. This site's **累積ランキング** instead displays the **automatically accumulated member meeting counts** from Meeguri Chronicle, which matches the integrated event diary.

## 5. Project file map

```text
index.html                 Home page, mobile navigation
report-editor.html         Existing Meeguri report designer with event link
event-diary.html           Event logger, JSON importer, calendar
ranking.html               Accumulated meeting chart, top-N and timeline zoom
assets/                    Common CSS, report and event JavaScript, site loader
data/catalog.js            Auto-generated list (initially empty)
data/templates/            👈 UPLOAD *.template.json HERE
data/people/sakurazaka/    👈 UPLOAD *.person.json HERE
data/people/hinatazaka/    👈 UPLOAD *.person.json HERE
data/people/nogizaka/      👈 UPLOAD *.person.json HERE
data/people/others/        👈 UPLOAD other *.person.json HERE
scripts/generate_catalog.py
.github/workflows/pages.yml Auto-publish GitHub Pages + discover JSONs
.nojekyll                 Disable Jekyll processing
```

### Local preview

Open a terminal in this folder and run `python3 -m http.server 8000`, then visit `http://localhost:8000/`. A plain `file://` double-click may block JSON fetches in browsers; use HTTP hosting for testing. Before uploaded JSONs are present, the site shows an empty-library message and still allows manual import.
