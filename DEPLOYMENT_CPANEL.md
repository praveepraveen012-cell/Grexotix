# cPanel Deployment Guide — Grexotix Edutech LLP

This project is structured specifically for **cPanel hosting** with a **static React + Vite production frontend**, a **Node.js + Express REST API backend (Phusion Passenger)**, and a **MySQL / MariaDB database**.

> **Before starting:** Verify in cPanel that your hosting plan includes **Setup Node.js App** and supports **Node.js 18.18+, 20.x, or 22.x**, plus **MySQL Databases** and **AutoSSL / HTTPS**.

---

## 1. Repository Layout

```text
grexotix/
  frontend/        # React + Tailwind CSS (Vite) -> builds to frontend/dist/
  backend/         # Node.js + Express REST API -> startup file: app.js
  database/
    schema.sql     # MySQL 8 / MariaDB 10.6+ schema (utf8mb4, InnoDB)
```

---

## 2. Create & Import the MySQL Database

1. Open **cPanel → MySQL Databases**.
2. Create a database (for example `cpaneluser_grexotix`).
3. Create a database user with a strong password and assign **ALL PRIVILEGES** on that database.
4. Open **cPanel → phpMyAdmin**, select the new database, click **Import**, and upload `database/schema.sql`.
5. Confirm tables were created:
   - `enquiries`
   - `newsletter_subscribers`
   - `admin_users`
   - `admin_sessions`
   - `audit_logs`

---

## 3. Deploy the Backend (Node.js REST API)

### Option A — Same-domain API mount (recommended: `https://grexotix.com/api`)
1. Upload the `backend/` folder contents (excluding `node_modules/`) to `/home/<cpaneluser>/grexotix-api/`.
2. Copy `.env.example` to `.env` inside `/home/<cpaneluser>/grexotix-api/.env` and set **real production values**:
   - `NODE_ENV=production`
   - `ALLOWED_ORIGINS=https://grexotix.com,https://www.grexotix.com`
   - `DB_HOST=localhost`
   - `DB_NAME`, `DB_USER`, `DB_PASSWORD` (from Step 2)
   - `SESSION_SECRET` & `IP_HASH_SALT` (generate with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)
   - `COOKIE_SECURE=true`
   - `SMTP_ENABLED=true`, `SMTP_HOST`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO=info@grexotix.com`
3. Open **cPanel → Setup Node.js App → Create Application**:
   - **Node.js version:** `20.x` or `22.x`
   - **Application mode:** `Production`
   - **Application root:** `grexotix-api`
   - **Application URL:** `grexotix.com/api` (or subdomain `api.grexotix.com` if you prefer Option B)
   - **Application startup file:** `app.js`
4. Click **Run NPM Install** inside cPanel.
5. Set file permissions: `.env` should be `600` (owner read/write only), folders `755`, source files `644`.

### Option B — Subdomain API (`https://api.grexotix.com`)
- Create subdomain `api.grexotix.com` in cPanel with SSL enabled.
- Set `ALLOWED_ORIGINS=https://grexotix.com,https://www.grexotix.com` and `COOKIE_DOMAIN=.grexotix.com` in backend `.env`.
- Build the frontend with `VITE_API_BASE_URL=https://api.grexotix.com`.

### Create the First Admin User (One-Time)
From the cPanel Terminal (inside the Node app virtual environment):
```bash
cd ~/grexotix-api
ADMIN_NAME="Grexotix Admin" ADMIN_EMAIL="admin@grexotix.com" ADMIN_PASSWORD="UseAStrong16+CharPassword!" npm run admin:create
```
Never store real passwords in source code or `.env.example`.

---

## 4. Build & Upload the Frontend

On your local machine:
```bash
cd frontend
# Leave VITE_API_BASE_URL blank for same-domain /api, or set https://api.grexotix.com
npm ci
npm run build
```
1. Upload everything **inside** `frontend/dist/` (including `.htaccess`, `robots.txt`, `sitemap.xml`, `images/`, `assets/`, `index.html`) directly into `public_html/`.
2. Confirm `public_html/.htaccess` is present (enable "Show Hidden Files" in cPanel File Manager).
3. Ensure `mod_rewrite` and `mod_headers` are active (standard on cPanel Apache/LiteSpeed).
4. Back up the old WordPress site before replacing `public_html/`.

---

## 5. SSL, CORS & Post-Deployment Checklist

1. Enable **AutoSSL / HTTPS** on `grexotix.com`, `www.grexotix.com` (and `api.grexotix.com` if used).
2. Verify `https://grexotix.com/api/health` returns `{ "status": "ok", "database": "connected" }`.
   - If you get a **404** on `/api/health` or form submissions, confirm in **cPanel → Setup Node.js App** that the `grexotix-api` application is **Started**, `Application startup file` is `app.js`, and `Application URL` is `grexotix.com/api` (the Express app supports both `/api/*` and stripped `/*` paths automatically).
3. Test live SMTP authentication and inbox delivery from cPanel Terminal (inside the Node app virtual environment):
   ```bash
   cd ~/grexotix-api
   npm run smtp:verify -- --send-test
   ```
   Confirm `SMTP connection verified` and that the test email arrives at `info@grexotix.com`. Note: keep `MAIL_FROM` matching an existing cPanel mailbox (usually the same address as `SMTP_USER`).
4. Submit one test enquiry via:
   - Contact Us form
   - WordPress / IT Service enquiry form
   - Campus to Corporate training proposal form
   - Register for Events form
   - Careers form (with a PDF resume)
   - Internship form
   - Footer newsletter form
5. Confirm each record appears in **phpMyAdmin** and notification email (with `Reply-To` set to the sender and resume attached for Careers) arrives at `info@grexotix.com`.
6. Sign in at `https://grexotix.com/admin`, confirm status updates and **Export CSV** work, then delete any test rows.
7. Test React Router deep links directly (refresh on `/campus-to-corporate`, `/services/web-development`, `/skill-hub`).
8. Confirm no `.env`, `schema.sql`, or source maps are accessible publicly.
