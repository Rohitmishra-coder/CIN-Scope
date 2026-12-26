# CINScope — Real Company Search (MCA Open Data)

This version uses the Ministry of Corporate Affairs (MCA) Company Master Data resource published on the Open Government Data (OGD) Platform India.

## What this version can do

- Search by exact registered company name.
- Search by CIN or LLPIN.
- Show company name, CIN/LLPIN, status, incorporation date, state, ROC, company class/category, listing status, NIC code, authorised capital, paid-up capital and registered office address when those fields are present in the source record.
- Open a company profile.
- Export returned search results as CSV.
- Keep the data.gov.in API key on the server, not in browser JavaScript.

## Important search limitation

The configured government resource supports exact field filters. It does not provide fuzzy or partial company-name matching through this endpoint. Therefore a search for `Jio` may not return `RELIANCE JIO INFOCOMM LIMITED`; use the exact registered legal name instead.

To support keyword/partial search such as `Jio`, CIN Scope needs a separately indexed copy of the full dataset or a provider/API that explicitly supports fuzzy name matching. Do not mistake an exact-name search for fuzzy search.

## Data limitations

The selected MCA master-data dataset does **not** contain director names, beneficial owners, shareholder lists, shareholding percentages or full financial statements. It contains master-data fields such as status, registration date, state, ROC, registered office, authorised capital and paid-up capital. This application does not invent missing information.

For additional official information, use MCA's own Company/LLP Master Data and View Public Documents services. Public documents may require login and payment.

## Requirements

- Node.js 18 or newer
- A free data.gov.in account and API key

## Setup

1. Download/extract this project.
2. Open a terminal in the project folder.
3. Open `.env` and replace `PASTE_YOUR_API_KEY_HERE` with your own API key.
4. Run:

   ```bash
   npm.cmd start
   ```

5. Open `http://localhost:3000`.

No npm packages are required. Node's built-in HTTP server and `fetch` are used.

## Get an API key

1. Open https://data.gov.in/
2. Create/sign in to your account.
3. Open your account profile / API key section and generate or copy your key.
4. Put it in `.env` as `DATA_GOV_IN_API_KEY=...`.

Never publish your `.env` file or commit it to a public Git repository.

## Data source

Resource: Registrars of Companies (RoC)-wise Company Master Data  
Publisher: Ministry of Corporate Affairs  
Portal: https://data.gov.in/catalog/company-master-data  
Resource ID: `4dbe5667-7b6b-41d7-82af-211562424d9a`

The dataset is a periodic snapshot, not a real-time status feed. Verify critical information on MCA before relying on it.

## Deployment

Deploy the Node.js project to a host that supports Node.js (for example, Render, Railway or another Node-compatible host). Add `DATA_GOV_IN_API_KEY` as a server-side environment variable in the host's dashboard. Do not put the key in frontend files.

The server exposes:
- `GET /api/health`
- `GET /api/search?type=name&query=EXACT%20LEGAL%20NAME`
- `GET /api/search?type=identifier&query=CIN_OR_LLPIN`

## Attribution

Contains Ministry of Corporate Affairs Company Master Data, published through the Open Government Data (OGD) Platform India under the Government Open Data License – India. MCA and the OGD Platform do not endorse this independent application.
