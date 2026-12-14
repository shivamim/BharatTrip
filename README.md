# BharatTrip Refund Desk

Open index.html in a modern browser. No install, API keys or backend. Keep the files together.

## Free GitHub Pages hosting

1. Create a public GitHub repository. Extract the ZIP first. Upload the contents so index.html is at the root of main.
2. In Settings → Pages, select Deploy from a branch, main, / (root), and Save. For this route, omit the optional .github folder when uploading.
3. Once published, open the URL in Settings → Pages. Share that URL with reviewers.

If pushing the full folder with Git, select GitHub Actions as the Pages source instead. Push main including .github/workflows/pages.yml. Run Publish Refund Desk manually from Actions if the first push preceded setup.

## Demo

Start with RF-1508. Compare Support and Finance, read the open complaint, then mark reviewed. Use / to search within a filter and the arrow keys to navigate. Select All refunds to search the entire dataset. Export downloads the filtered records. Chart bars show February through June by request date, falling back to Finance receipt date. Categories overlap.

Try AI triage with the examples. The browser compares unique words using inverse document frequency and cosine similarity. Labels come from manually categorized synthetic complaint templates and six extra examples. Below 0.22 the tool defers to manual review. Example matches do not measure generalization. Confirm booking details independently.

## Scope

The included PDF and data.js become public when deployed. Only use synthetic data. The 749 tracker IDs exclude off-tracker complaints. Repeat entries show first-row values and require manual reconciliation. Review marks use localStorage on the current origin. No messages are transmitted and no payments are initiated.

DM Sans is bundled under the SIL Open Font License. See FONT-LICENSE.txt.
