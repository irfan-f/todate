# Deploy — Hostinger VPS (todate.irfan-f.com)

Static build output (`dist/`) is served by nginx at `/var/www/todate`. Deploy manually from your machine via SSH/rsync.

| Role | Linux user | Web root | nginx site name | Deploy key (Mac) |
|------|------------|----------|-----------------|------------------|
| This app | `deploy-todate` | `/var/www/todate` | `todate` | `~/.ssh/id_ed25519_todate_deploy` |
| Portfolio | `deploy-portfolio` | `/var/www/portfolio-site` | `portfolio-site` | `~/.ssh/id_ed25519_portfolio_deploy` |

Admin tasks (nginx, certbot) use your normal VPS login (e.g. `irf`).

GitHub Actions runs **CI only** — it does not deploy to Pages.

## Deploy (every release)

```bash
npm run build
rsync -avz --delete \
  -e "ssh -i ~/.ssh/id_ed25519_todate_deploy" \
  dist/ deploy-todate@YOUR_VPS_IP:/var/www/todate/
```

Set `VITE_GOOGLE_CLIENT_ID` in `.env` before build if you use Drive sync.

## One-time VPS setup

### 1–3. User, key, web root

Same pattern as [portfolio-site deploy](https://github.com/irfan-f/portfolio-site/blob/main/deploy/README.md): user `deploy-todate`, key `id_ed25519_todate_deploy`, web root `/var/www/todate`.

### 4. nginx

```bash
sudo cp deploy/nginx/todate.conf /etc/nginx/sites-available/todate
sudo ln -sf /etc/nginx/sites-available/todate /etc/nginx/sites-enabled/todate
sudo nginx -t && sudo systemctl reload nginx
```

Do **not** put `todate.irfan-f.com` in `default-catchall`.

### 5. DNS + TLS

`todate` → **A** → VPS; `sudo certbot --nginx -d todate.irfan-f.com`.

### 6. Google Drive OAuth

**Authorized JavaScript origins:** `https://todate.irfan-f.com`

## Retire GitHub Pages

1. **Settings → Pages** → Source: **None**.
2. Remove `https://irfan-f.github.io` from Google OAuth origins when ready.
3. Update portfolio/links to `https://todate.irfan-f.com`.

## Verify

```bash
curl -sI --resolve todate.irfan-f.com:443:127.0.0.1 https://todate.irfan-f.com/
```
