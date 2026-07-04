# Krithathmika digital magazine

Static website version of the Krithathmika science magazine.

## Open locally

Open `index.html` directly in a browser. For the closest GitHub Pages behavior, run a local server from this folder:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Host on GitHub Pages

1. Create a GitHub repository.
2. Upload everything in this folder.
3. Go to repository `Settings` > `Pages`.
4. Set the source to the main branch root.
5. Open the Pages URL GitHub gives you.

All PDFs are local files under `assets/pdfs`, so the website works without a backend.
