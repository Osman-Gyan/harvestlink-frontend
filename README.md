# HarvestLink Board: Frontend

**Project overview.** HarvestLink Board helps smallholder farmers and traders in Ghana see farmgate prices, spot perishable produce that must sell soon, and learn post-harvest handling. This repository is the **frontend** (HTML, CSS, vanilla JavaScript). It talks to the separate backend API.

- **Farmers** post produce and prices, edit listings and accept or decline buyer inquiries.
- **Buyers** search and filter the price board, send inquiries and track Pending / Accepted / Declined.
- **Everyone** can read the Post-Harvest & Storage Learning Hub.
- **Admins** moderate listings, manage guides and see market summary counts.

## Deployment links

| Part | Link |
|---|---|
| Frontend (GitHub Pages) | https://osman-gyan.github.io/harvestlink-frontend/ |
| Backend API (Render) | https://harvestlink-backend-6lbl.onrender.com |
| Backend repository | https://github.com/Osman-Gyan/harvestlink-backend |

> The backend sleeps on Render's free tier; the first load may take about 50 seconds.

## Login details

| Role | Email | Password |
|---|---|---|
| Admin | admin@harvestlink.com | Admin@12345 |
| Farmer / Seller | farmer@test.com | password123 |
| Buyer / Trader | buyer@test.com | password123 |

## Feature checklist

| # | Requirement | Done |
|---|---|---|
| 1 | Registration and login with Farmer / Buyer roles | ✅ |
| 1 | Profile page (region, role, contact, preferred market) | ✅ |
| 1 | Edit profile | ✅ |
| 2 | Sellers post produce/price entries with freshness status | ✅ |
| 2 | Search and filter by produce, location/market, freshness | ✅ |
| 3 | Buyer inquiry on a listing, tracked as Pending / Accepted / Declined | ✅ |
| 3 | Post-Harvest & Storage Guide with search/filter by crop or topic | ✅ |
| 4 | Admin edits or removes listings | ✅ |
| 4 | Admin adds / updates guides | ✅ |
| 4 | Admin summary counts (active listings, inquiries, users by role) | ✅ |
| - | Responsive layout, role-based navigation, user text escaped against XSS | ✅ |

## Installation (run locally)

1. Start the backend first (see the backend README); it runs on `http://localhost:5001`.
2. Clone and serve this folder with any static server:

```bash
git clone https://github.com/osman-gyan/harvestlink-frontend.git
cd harvestlink-frontend
python -m http.server 5500      # or use the VS Code "Live Server" extension
```

3. Open `http://localhost:5500`. The backend `.env` must list that origin in `FRONTEND_URL`.

On `localhost` the app uses `http://localhost:5001/api`. For deployment, edit `js/config.js` and set your Render URL.

## AI Accountability & Attribution Log

| AI tool | Used for | What I modified / verified myself |
|---|---|---|
| Claude (Anthropic) | CSS layout and the fetch helper that sends the login token | Scaffolded the pages and chose the color scheme & layout |
| Claude (Anthropic) | Suggested escaping user text before inserting into the page | Tested it myself by submitting `<img src=x onerror=alert(1)>` as a produce name and `<script>alert(1)</script>` in the market and inquiry message. They showed as plain text with no popup, and DevTools showed `&lt;` and `&gt;`. Removing `esc()` temporarily made the alert fire, which confirmed the fix works.|

**Personal reflection:** 
While pushing my README, Git rejected my push because I had edited it on GitHub, so I fixed it with git pull --rebase. I also noticed a "Cancel edit" button showing when it should be hidden, and fixed it with a CSS [hidden] rule.