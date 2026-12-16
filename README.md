# MSH Motion Website (Hybrid 2D + 3D Interactive Experience)

MSH Motion Website သည် **2D Environment** နှင့် **3D Focal Objects** များကို ပေါင်းစပ်ဖန်တီးထားသော Interactive Motion Website တစ်ခုဖြစ်ပါသည်။ Website တစ်ခုလုံးကို 3D လုပ်မည့်အစား လိုအပ်သော အဓိကနေရာများ (Logo, Door, Characters, Stairs) ကိုသာ 3D အသုံးပြုပြီး ကျန်အပိုင်းများကို 2D နည်းပညာများဖြင့် ပေါင်းစပ်ထားသောကြောင့် Desktop ရော Mobile တွင်ပါ ပေါ့ပါးမြန်ဆန်စွာ အသုံးပြုနိုင်မည်ဖြစ်ပါသည်။

---

## 🛠 Project Tech Stack (အသုံးပြုထားသော နည်းပညာများ)

| နည်းပညာ (Technology)          | အသုံးပြုရသည့် ရည်ရွယ်ချက် (Purpose)                                                                                                           |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vite**                      | Project ကို အမြန်ဆုံး Build လုပ်ရန်နှင့် Local Development Server အဖြစ် Run ရန်။                                                              |
| **Vanilla JavaScript (ES6+)** | Website ၏ အဓိက Logic များနှင့် 2D/3D အစိတ်အပိုင်းများကို ချိတ်ဆက်ထိန်းချုပ်ရန်။                                                               |
| **HTML5 & CSS3**              | 2D Environment (နံရံ၊ ကြမ်းခင်း၊ UI Buttons, Popups) နှင့် Responsive Layout တည်ဆောက်ရန်။                                                     |
| **Three.js**                  | Blender မှ ထုတ်ပေးသော 3D Models (`.glb`) များကို Browser ပေါ်တွင် Render လုပ်ပြရန်နှင့် Click/Hover Interaction များ ပြုလုပ်ရန်။              |
| **GSAP & ScrollTrigger**      | 2D နှင့် 3D Elements များ၏ ရွေ့လျားမှု (Animations)၊ Camera Transition နှင့် Scroll ဆွဲလျှင် ဖြစ်ပေါ်မည့် Storytelling များကို ထိန်းချုပ်ရန်။ |
| **Lenis**                     | User Scroll ဆွဲသည့်အခါ ညက်ညောချောမွေ့ (Smooth Scrolling) နေစေရန်။                                                                             |
| **Blender & Draco**           | 3D Asset များ ဖန်တီးရန်နှင့် ဖိုင်ဆိုဒ်သေးငယ်ပြီး Website အဖွင့်မြန်စေရန် (3D Compression)။                                                   |

---

## 💻 စတင်မလုပ်ဆောင်မီ စက်ထဲတွင် ရှိထားရမည့် Software များ (Prerequisites)

Project ကို ကိုယ့်စက်ထဲတွင် Clone ဆွဲပြီး Run နိုင်ရန် အောက်ပါ Software (၂) ခုကို စက်ထဲတွင် မဖြစ်မနေ Install လုပ်ထားရပါမည်။

1. **Node.js (v18 နှင့်အထက် - LTS Version):** JavaScript code များနှင့် Vite server ကို run ရန် လိုအပ်ပါသည်။ (Node.js သွင်းလိုက်လျှင် **npm** သည် အလိုအလျောက် ပါဝင်လာပါမည်)။
   - Download Link: [https://nodejs.org](https://nodejs.org)
2. **Git:** GitHub မှ code များကို ရယူရန် (Clone/Pull) နှင့် မိမိရေးထားသော code များ ပြန်တင်ရန် (Push) လိုအပ်ပါသည်။
   - Download Link: [https://git-scm.com](https://git-scm.com)
3. **VS Code (Code Editor):** Code များ ရေးသားရန် အကြံပြုပါသည်။
   - Download Link: [https://visualstudio.com](https://visualstudio.com)

_(Install လုပ်ပြီးပါက Terminal/CMD ဖွင့်ပြီး `node -v`, `npm -v`, `git --version` ဟု ရိုက်စစ်ကြည့်ပါ။ Version နံပါတ်များ ပေါ်လာပါက အဆင်သင့်ဖြစ်ပါပြီ)_

---

## 🚀 Project Setup & Run ပြုလုပ်နည်း အဆင့်ဆင့်

Team Member များအနေဖြင့် မိမိတို့စက်ထဲတွင် Project စတင် Run ရန် အောက်ပါအဆင့်များအတိုင်း လုပ်ဆောင်ပါ။

### အဆင့် (၁) GitHub မှ Project ကို Clone ဆွဲခြင်း

Project ထားလိုသော Folder ထဲတွင် Terminal (သို့မဟုတ် Git Bash) ဖွင့်ပြီး အောက်ပါ command ကို ရိုက်ပါ။

```bash
git clone https://github.com/Ashmoon32/msh-motion-website.git
```

### အဆင့် (၂) Project Folder ထဲသို့ ဝင်ရောက်ခြင်း

```bash
cd msh-motion-website
```

### အဆင့် (၃) လိုအပ်သော Library များ (Dependencies) ထည့်သွင်းခြင်း

`package.json` ထဲတွင် မှတ်သားထားသော Three.js, GSAP, Lenis နှင့် Vite တို့ကို စက်ထဲသို့ Download ဆွဲရန် အောက်ပါ command ကို မဖြစ်မနေ ရိုက်ရပါမည်။

```bash
npm install
```

### အဆင့် (၄) Local Server စတင် Run ခြင်း

```bash
npm run dev
```

Command ရိုက်ပြီးပါက Browser အလိုအလျောက် ပွင့်လာမည်ဖြစ်ပြီး **`http://localhost:3000`** (သို့မဟုတ် **`http://127.0.0.1:3000`**) တွင် Website ကို စတင်မြင်တွေ့ရပါမည်။

---

## 📂 Project Folder Structure နှင့် ဖိုင်တစ်ခုချင်းစီ၏ အသုံးဝင်ပုံ

Code များ ရောထွေးမသွားစေရန် Folder နှင့် File များကို တာဝန်ခွဲခြားထားပါသည်။ မိမိရေးသားရမည့် အပိုင်းအလိုက် သက်ဆိုင်ရာ ဖိုင်ထဲတွင်သာ ရေးသားပါ။

```text
msh-motion-website/
├── public/                        # Build လုပ်လျှင် တိုက်ရိုက်ပါသွားမည့် Static ဖိုင်များ
│   ├── draco/                     # ချုံ့ထားသော 3D Model (.glb) များကို Browser မှ ပြန်ဖြည်ရန် Decoder ဖိုင်များ (မဖျက်ရ)
│   ├── models/                    # Blender Team မှ ထုတ်ပေးသော 3D ဖိုင်များ (.glb) ထည့်ရန်နေရာ
│   ├── images/                    # 2D Environment ပုံများ (နံရံ၊ ကြမ်းခင်း၊ UI ပုံများ) ထည့်ရန်နေရာ
│   └── videos/                    # Mobile တွင် 3D အစား ပြသမည့် Fallback Video များ ထည့်ရန်နေရာ
│
├── src/                           # အဓိက ရေးသားရမည့် Source Code များ
│   ├── 3d/                        # Three.js (3D ပိုင်းဆိုင်ရာ) Code များ
│   │   ├── SceneManager.js        # 3D Scene, Camera, မီးအလင်းရောင် (Lighting) နှင့် Renderer တည်ဆောက်သည့်ဖိုင်
│   │   ├── AssetLoader.js         # public/models/ ထဲမှ .glb ဖိုင်များကို ခေါ်သွင်းသည့်ဖိုင် (Draco နှင့် တွဲသုံးသည်)
│   │   └── Interactions.js        # 3D Object များကို Mouse ဖြင့် Click/Hover လုပ်လျှင် အလုပ်လုပ်စေမည့်ဖိုင် (Raycaster)
│   │
│   ├── animations/                # GSAP နှင့် Lenis (လှုပ်ရှားမှုပိုင်းဆိုင်ရာ) Code များ
│   │   ├── SmoothScroll.js        # Website တစ်ခုလုံး Scroll ဆွဲရာတွင် ညက်ညောစေရန် Lenis ကို ချိန်ညှိသည့်ဖိုင်
│   │   └── TimelineController.js  # Scroll ဆွဲလျှင် 2D နောက်ခံနှင့် 3D Object/Camera များ အချိန်ကိုက် ရွေ့လျားစေရန် ရေးရမည့်ဖိုင်
│   │
│   ├── components/                # 2D UI နှင့် Popup Logic များ
│   │   └── UIController.js        # ခလုတ်နှိပ်ခြင်း (Button Click)၊ Modal Popup အဖွင့်/အပိတ်နှင့် Menu များ ထိန်းချုပ်သည့်ဖိုင်
│   │
│   ├── utils/                     # အထောက်အကူပြု Logic များ
│   │   └── DeviceCheck.js         # ဝင်ကြည့်သူသည် Mobile လား Desktop လား စစ်ဆေးပြီး Performance ထိန်းညှိပေးသည့်ဖိုင်
│   │
│   ├── styles/                    # CSS ဒီဇိုင်းဖိုင်များ
│   │   ├── reset.css              # Browser Default Margin/Padding များကို ရှင်းလင်းသည့်ဖိုင်
│   │   ├── layout.css             # 2D နောက်ခံ၊ 3D Canvas နှင့် UI Overlay တို့ကို အလွှာလိုက် (z-index) ထပ်ပေးသည့်ဖိုင်
│   │   └── components.css         # Buttons, Navigation Bar, Loading Screen နှင့် Card ဒီဇိုင်းများ ရေးရမည့်ဖိုင်
│   │
│   └── main.js                    # Project တစ်ခုလုံး၏ ဝင်ပေါက် (Entry Point) - ဖိုင်အားလုံးကို စုစည်းပြီး စတင် Run သည့်ဖိုင်
│
├── .gitignore                     # GitHub ပေါ် မတင်သင့်သည့် ဖိုင်ကြီးများ (node_modules, dist) ကို ဖယ်ထုတ်ပေးသည့်ဖိုင်
├── index.html                     # Website ၏ အဓိက HTML Structure (2D Layer, 3D Canvas နှင့် UI များ ပါဝင်သည်)
├── package.json                   # Project တွင် အသုံးပြုထားသော Library စာရင်းနှင့် Script Command များ ပါဝင်သည့်ဖိုင်
├── package-lock.json              # Library Version များ အားလုံး တူညီနေစေရန် ထိန်းပေးသည့်ဖိုင် (မဖျက်ရ)
├── vite.config.js                 # Vite Server (Port 3000, Host 0.0.0.0) Settings များ သတ်မှတ်ထားသည့်ဖိုင်
└── README.md                      # Project လမ်းညွှန်စာအုပ် (လက်ရှိဖတ်နေသော ဖိုင်)
```

---

## 🤝 Team အတူတူ အလုပ်လုပ်ရန် Git Commands များ (Git Workflow)

Code များ ရေးသားရာတွင် တစ်ယောက်နှင့်တစ်ယောက် Code များ မထပ်စေရန် (Conflict မဖြစ်စေရန်) အောက်ပါ Git command များကို အစဉ်လိုက် အသုံးပြုပါ။

**၁။ အလုပ်မစမီ နောက်ဆုံးရ Code များကို အရင်ဆွဲယူပါ (အမြဲလုပ်ရန်):**

```bash
git pull origin main
```

**၂။ မိမိရေးသားပြီးသော Code များကို GitHub ပေါ် ပြန်တင်ရန်:**

```bash
git status                              # မိမိပြင်ဆင်ထားသော ဖိုင်များကို စစ်ဆေးရန်
git add .                               # ပြင်ဆင်ထားသမျှ ဖိုင်အားလုံးကို ထည့်သွင်းရန်
git commit -m "ဘာလုပ်ခဲ့လဲ အကျဉ်းချုပ်ရေးပါ"  # ဥပမာ - git commit -m "Add hero section styling"
git push origin main                    # GitHub ပေါ်သို့ အပြီးသတ် တင်ရန်
```

---

## ⚠️ ဖြစ်တတ်သော Error များနှင့် ဖြေရှင်းနည်း (Troubleshooting)

- **Error 1: `localhost:3000` ဖွင့်မရခြင်း (`ERR_CONNECTION_REFUSED`)**
  - **ဖြေရှင်းနည်း:** Browser address bar တွင် `localhost` အစား **`http://127.0.0.1:3000`** ဟု ပြောင်းရိုက်ပြီး ဖွင့်ကြည့်ပါ။ (Laragon သို့မဟုတ် XAMPP ဖွင့်ထားမိပါက ခဏပိတ်ထားပါ)။
- **Error 2: `Found another Vite dev process... (PID XXXXX)`**
  - **ဖြေရှင်းနည်း:** အရင် run ထားသော server မပိတ်မိဘဲ ကျန်နေခြင်းဖြစ်သည်။ Terminal တွင် `taskkill /F /PID XXXXX` (XXXXX နေရာတွင် Error တွင်ပြသော နံပါတ်ထည့်ပါ) ဟု ရိုက်ပြီး `npm run dev` ပြန် run ပါ။
- **Error 3: `3D Model (.glb)` များ ပေါ်မလာခြင်း**
  - **ဖြေရှင်းနည်း:** Blender မှ export ထုတ်ထားသော `.glb` ဖိုင်သည် `public/models/` folder အောက်တွင် ရှိမရှိ စစ်ဆေးပါ။ Code ထဲတွင် လမ်းကြောင်းရေးသည့်အခါ `/models/filename.glb` ဟု ရေးရပါမည် (`public/` ထည့်ရေးရန် မလိုပါ)။
