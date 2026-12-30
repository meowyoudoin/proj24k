# Project 24K

A mobile spending and rewards tracker for everyday purchases in Singapore.

**[Open the offline dashboard](https://meowyoudoin.github.io/proj24k/)** · [Open Local on this Mac](http://127.0.0.1:24828/)

## Switch dashboards

Use the two buttons at the top. The highlighted button shows which copy is open.

| Button | Where records live | When to use it |
| --- | --- | --- |
| Local · Mac | Your separately installed Mac database | Everyday tracking and Wallet inbox review when the Mac is reachable |
| GitHub · Offline | The current browser on this device | Manual entry when the Mac is unavailable |

**Switching changes the page you see. It does not copy or merge records.** Save a transaction before switching. The public site starts empty and has no direct access to the private database.

### On a Mac

Start your private dashboard first. The Local button opens the service on this computer. The private service and Wallet receiver are not included in this repository.

### On an iPhone

1. On home Wi-Fi, open the paired local dashboard in Safari.
2. Tap **GitHub · Offline** once. The page remembers the Mac’s local address in this browser. The address travels in a URL fragment that the page removes. Pairing keys and transactions are excluded.
3. Wait for **Ready offline** before going offline. Tap **Local · Mac** to return when the Mac is awake and reachable.

If you open GitHub first, tap Local to enter the private HTTPS dashboard address. Never enter a pairing key. A different browser or Home Screen installation may need its own setup. If the Mac is unavailable, use Back to return to the offline copy.

## Track spending and rewards

- **Transactions** records purchases, refunds and reimbursements. Log wallet funding separately to avoid double-counting spending.
- **Which card?** compares estimated earnings against remaining monthly caps. Check the payment channel and merchant category. Online merchant search requires internet access. Saved category data and the calculator work offline.
- **Settings** controls the UOB Lady’s category, quarterly Trust reward mode and card rates. Estimates may differ from issuer statements.
- **Budget, Savings, Debt, Invest, Goals and Recurring** help plan the year. Select a 2027 month for the full dashboard.

## Keep a backup

Use **Export backup** before clearing browser data or changing devices. **Import backup replaces the destination’s records.** It does not merge them. To reconcile a few offline purchases, check the Wallet inbox and enter only missing items in Local.

Keep backups private. Never commit transaction logs, statements, credentials, keys or certificates. The offline dashboard and the iPhone Wallet queue are independent. GitHub Pages cannot receive Wallet submissions.

## Site files

The static site uses `index.html` and `sw.js`. GitHub Pages serves the root of the main branch. No build step is required. After an update, reload while online to refresh the cached page.
