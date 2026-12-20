# Kavinraj K — Professional Portfolio

Clean, responsive, recruiter-ready personal portfolio built with vanilla HTML, CSS, and JavaScript (no build step required).

## 1. Photo Already Added
- Your portrait photo is already saved inside `assets/profile.jpg` (Hero Portrait Card).
- A tightly framed circular-ready headshot is saved at `assets/avatar.jpg` (top-left Gmail-style navbar avatar).
- To replace your photo anytime, overwrite `assets/profile.jpg` (and optionally `assets/avatar.jpg`) and refresh (`Ctrl + Shift + R`).

## 2. Run in VS Code (Local + Network URL)
Make sure you open the **`kavinraj-portfolio`** folder directly in VS Code (**File → Open Folder → `kavinraj-portfolio`**).

Then choose any one method:
- **Shortcut:** Press **`Ctrl + Shift + B`** inside VS Code.
- **Terminal:** Run:
  ```bash
  python start_server.py
  ```
- **Windows Double-Click:** Double-click **`run_portfolio.bat`**.

The terminal will print both URLs:
```
Local URL   : http://localhost:8000
Network URL : http://<your-lan-ip>:8000
```
Open the **Network URL** on your phone or another laptop connected to the same Wi-Fi or mobile hotspot.

> **If your phone cannot open the Network URL:** Allow Python/Port `8000` through **Windows Defender Firewall** on Private Networks, or temporarily check that both devices share the same Wi-Fi/hotspot without client isolation.

## 3. Folder Structure
```
kavinraj-portfolio/
├── index.html
├── css/styles.css
├── js/main.js
├── assets/
│   ├── profile.jpg            <-- Hero portrait photo (included)
│   ├── avatar.jpg             <-- Top-left circular avatar (included)
│   ├── favicon.svg
│   ├── Kavinraj_K_Resume.pdf  <-- Replace anytime with your updated PDF
│   └── PHOTO_INSTRUCTIONS.txt
├── start_server.py            <-- Local + Network URL server
├── run_portfolio.bat          <-- One-click Windows launcher
└── .vscode/
    ├── tasks.json             <-- Ctrl+Shift+B launcher
    ├── launch.json            <-- F5 launcher
    └── settings.json
```

## 4. Free Online Deployment (Optional)
Push this folder to a GitHub repository and enable **GitHub Pages** (Settings → Pages → Branch: `main`, Folder: `/root`) or import it on **Vercel**.
