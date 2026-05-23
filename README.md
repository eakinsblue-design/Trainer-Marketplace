# TrainMatch — Trainer Marketplace

A two-sided marketplace for finding, booking, and connecting with personal trainers.

---

## 🚀 Deploy to Vercel (Step-by-Step)

### Step 1 — Create a GitHub Account
Go to [github.com](https://github.com) and sign up for a free account if you don't have one.

### Step 2 — Create a New Repository
1. Click the **+** icon (top right) → **New repository**
2. Name it: `trainer-marketplace`
3. Set it to **Public**
4. Click **Create repository**

### Step 3 — Upload Your Files
You have two options:

**Option A — Easy (drag and drop in browser):**
1. On your new repo page, click **uploading an existing file**
2. Drag ALL the files from this folder into the upload area
3. Make sure to upload the full folder structure:
   - `src/App.jsx`
   - `src/index.js`
   - `public/index.html`
   - `package.json`
   - `vercel.json`
   - `.gitignore`
4. Click **Commit changes**

**Option B — Via terminal (if you have Node.js installed):**
```bash
cd trainer-marketplace
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/trainer-marketplace.git
git push -u origin main
```

### Step 4 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and click **Sign Up**
2. Choose **Continue with GitHub** — this links your accounts
3. Click **Add New Project**
4. Find `trainer-marketplace` in the list and click **Import**
5. Vercel auto-detects it as a React app — don't change any settings
6. Click **Deploy**
7. Wait ~60 seconds — you'll get a live URL like:
   `https://trainer-marketplace-yourname.vercel.app`

**That's it. Your app is live.**

---

## 🔄 Making Updates Later

Once connected to Vercel, every time you update a file on GitHub:
- Vercel automatically rebuilds and redeploys
- Changes are live in under 60 seconds
- You can preview every deploy before it goes live

---

## 🌐 Adding a Custom Domain (Optional)

If you want a real domain like `trainmatch.com`:
1. Buy a domain on [Namecheap](https://namecheap.com) (~$10–15/year)
2. In Vercel → your project → **Settings** → **Domains**
3. Add your domain and follow the DNS instructions
4. Vercel handles SSL (https) automatically for free

---

## 📦 Tech Stack

| Layer | Tool | Cost |
|-------|------|------|
| Frontend | React 18 | Free |
| Hosting | Vercel | Free |
| Version control | GitHub | Free |
| Custom domain | Namecheap (optional) | ~$12/yr |

---

## 🔮 Next Steps to Make It a Real Platform

1. **Database** — Add [Supabase](https://supabase.com) (free tier) so trainer profiles actually save
2. **Auth** — Supabase Auth so trainers log in and manage their own profiles
3. **Payments** — [Stripe Connect](https://stripe.com/connect) for real booking payments + trainer payouts
4. **Messaging** — [Stream](https://getstream.io) or Firebase Realtime Database for live chat
5. **Media storage** — Supabase Storage or [Cloudinary](https://cloudinary.com) for photo/video uploads

---

## 📍 Built for Greenville, NC
