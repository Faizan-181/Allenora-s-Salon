# Vercel Deployment Guide
## Alle'nora Annie's Signature Salon

---

## METHOD 1 — GitHub + Vercel (Recommended)

### STEP 1: GitHub Account Banayein
1. https://github.com par jayein
2. "Sign up" karein (free)
3. Email verify karein

### STEP 2: New Repository Banayein
1. GitHub par "+" button → "New repository"
2. Repository name: `allenora-salon`
3. Private ya Public — aap ki marzi
4. "Create repository" click karein

### STEP 3: Code GitHub Par Upload Karein

**Option A — GitHub Desktop (Aasaan)**
1. https://desktop.github.com download karein
2. "Add existing repository" → project folder select karein
3. "Publish repository" click karein

**Option B — Command Line**
```bash
cd allenora-salon-react
git init
git add .
git commit -m "Initial commit — Alle'nora Salon Website"
git branch -M main
git remote add origin https://github.com/AAPKA_USERNAME/allenora-salon.git
git push -u origin main
```

### STEP 4: Vercel Account Banayein
1. https://vercel.com par jayein
2. "Sign Up" → "Continue with GitHub" (same GitHub account)
3. GitHub allow karein

### STEP 5: Project Deploy Karein
1. Vercel dashboard par "Add New → Project"
2. GitHub repo list mein se `allenora-salon` select karein
3. Import karein
4. Settings auto-detect hongi (Vite):
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **"Deploy" button click karein**

### STEP 6: Live!
- 1-2 minute mein website live ho jayegi
- URL milega: `https://allenora-salon.vercel.app`
- Custom domain baad mein add kar sakte hain

---

## METHOD 2 — Vercel CLI (Direct, No GitHub)

### STEP 1: Node.js Install Karein
https://nodejs.org se LTS version download karein

### STEP 2: Terminal/Command Prompt Kholein
Windows: Start → "cmd" search karein
Mac: Terminal app kholein

### STEP 3: Project Folder Par Jayein
```bash
cd Desktop/allenora-salon-react
```

### STEP 4: Dependencies Install Karein
```bash
npm install
```

### STEP 5: Vercel CLI Install Karein
```bash
npm install -g vercel
```

### STEP 6: Deploy Karein
```bash
vercel
```
- Email enter karein
- Verify karein
- Questions ke answers:
  - Set up and deploy? → **Y**
  - Which scope? → **Your account**
  - Link to existing project? → **N**
  - Project name? → **allenora-salon** (ya koi bhi naam)
  - Directory? → **./** (Enter press karein)

### STEP 7: Live!
URL terminal mein show hoga:
`https://allenora-salon-XXXXX.vercel.app`

---

## CUSTOM DOMAIN ADD KARNA

Agar aap ka apna domain hai (e.g. allenora.pk):

1. Vercel dashboard → apna project kholein
2. "Settings" → "Domains"
3. "Add Domain" → domain name enter karein
4. DNS settings apne domain provider par update karein:
   - Type: **CNAME**
   - Name: **www**
   - Value: **cname.vercel-dns.com**
5. 24 ghante mein active ho jayega

**Free domains (agar apna domain nahi):**
- `.vercel.app` — Vercel free deta hai
- https://www.freenom.com — free .tk, .ml domains

---

## FUTURE UPDATES (Code Change Karne Ke Baad)

### GitHub method use kiya hai to:
```bash
git add .
git commit -m "Website update"
git push
```
Vercel automatically redeploy kar dega!

### CLI method use kiya hai to:
```bash
vercel --prod
```

---

## ENVIRONMENT CHECK

Vercel par Vite project ke liye ye settings honi chahiye:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
- **Node.js Version:** 18.x

---

## HELP

- Vercel Docs: https://vercel.com/docs
- Vite Deploy Guide: https://vitejs.dev/guide/static-deploy
- GitHub Help: https://docs.github.com

---

**Website deploy hone ke baad URL share karein!**
