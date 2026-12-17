# Student Resume Portal

Static site (GitHub Pages) + Supabase free tier (database + file storage + admin login).

## Setup
1. Create a free project at supabase.com.
2. SQL Editor → paste `setup.sql` → Run.
3. Authentication → Users → Add user (your email + password). Then Authentication → Sign In / Providers → turn OFF "Allow new users to sign up".
4. Project Settings → API → copy Project URL and anon public key into `config.js`.
5. Push this folder to a GitHub repo → Settings → Pages → Deploy from branch `main` / root.
6. Students use `https://<you>.github.io/<repo>/`. You use `/admin.html` (never linked anywhere).
