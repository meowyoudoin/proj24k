# Project 24K

[Open Project 24K](https://meowyoudoin.github.io/proj24k/) · [Open Local on this Mac](http://127.0.0.1:24828/)

A mobile budget, transaction and card rewards tracker. Open **Wallet inbox** to switch between Local and GitHub. The public site starts empty and works independently without a server.

## Pair once per trusted browser

1. Open the private Local dashboard. Expand **Wallet inbox** and select **Pair GitHub**.
2. Open **GitHub** from that same inbox. On your phone, first open Local via the paired HTTPS dashboard on your home network.
3. In the GitHub dashboard’s **Wallet inbox**, enter the eight-digit code within three minutes. Tap **Pair and sync** and allow local network access if prompted.
4. Look for **Synced with Mac**. Open the page online once and wait for **Ready offline** before relying on offline access.

A paired browser saves a copy of your records on that device and connects directly to your Mac. Financial records are never committed to the repository. Pair only if you trust the device and all scripts hosted on this GitHub Pages origin. Keep codes and backups private. To stop access, use **Revoke access** on Local, then **Disconnect** on each browser. Revocation does not erase existing browser copies.

## When the Mac is unavailable

Use the GitHub copy for offline edits. Keep the browser data intact. The open page retries after edits, on reconnect, when brought to the foreground and periodically. Both dashboards must be able to reach the same private service. A sleeping Mac, a blocked local network request or a closed browser can delay sync. This is not a cloud backup.

Separate edits merge by record. If both copies changed the same field, open **Wallet inbox → Sync now** to review the choice. Review possible duplicate purchases entered independently. Imported backups replace records and can affect the paired Mac. The private Wallet tap inbox stays on Local.

## Dashboard

Select a 2027 month for the full budget, debt, investing, savings goals and subscription views. Use **Which card?** to compare estimated rewards and **Settings** to adjust rates. Online merchant lookup requires connectivity. Check estimates against bank statements.

The static site uses `index.html` and `sw.js`. The private Mac service, certificates, financial files and Wallet receiver are intentionally excluded.
