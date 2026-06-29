# renewal-form-react

استمارة **تجديد عقود المعلمين** — نموذج بسيط بيدخله المعلم لتجديد عقده، وصفحة للأدمن/صاحب القرار يوافق عليها. بسيط جداً — صفحتين فقط.

> الاسم المقترح: **`renewal-form-react`**
> المجلد الحالي: `E:\renewal-form`
> آخر تعديل: **2026-05-10**

---

## 🎯 الهدف من المشروع

نموذج إلكتروني بدل الاستمارة الورقية لتجديد عقود المعلمين:

### صفحات الـ app
1. **`/`** — `TeacherForm` (الاستمارة اللي بيملاها المعلم)
2. **`/mo`** — `OwnerMo` (صفحة الأدمن / صاحب القرار لمراجعة الاستمارات)

### مميزات
- متجاوب (responsive).
- دعم HashRouter أو BrowserRouter (يتحدد من env).
- تخزين في Firebase.
- Dual hosting config (Vercel + Netlify).

---

## 🛠️ التقنيات المستخدمة

### Core
- **React 19.2** + **Vite 8** (JSX — مفيش TypeScript)
- **React Router DOM 7.15** — يدعم `BrowserRouter` أو `HashRouter`
- **Tailwind CSS 4.3** (عبر `@tailwindcss/vite`)
- **Firebase 12.13** (Auth + Firestore)
- **Lucide React 1.14** (icons)

### Dev
- ESLint 10 + react-hooks plugin

### Hosting
- **Vercel** (`vercel.json`)
- **Netlify** (`netlify.toml`)
- **Firebase** (firebase.json — يبدو hosted via Firebase Hosting too)

---

## 📦 هيكل المشروع

```
renewal-form/
├── src/
│   ├── App.jsx               # Root — Router switch
│   ├── main.jsx
│   ├── firebase.js           # Firebase init
│   ├── pages/
│   │   ├── TeacherForm.jsx   # استمارة المعلم
│   │   └── OwnerMo.jsx       # صفحة المراجعة
│   └── assets/
├── public/
├── dist/
├── vercel.json
├── netlify.toml
├── firebase.json
├── vite.config.js
└── package.json
```

### الـ Routing Logic
```jsx
const Router = import.meta.env.VITE_USE_HASH_ROUTER === 'true' ? HashRouter : BrowserRouter;

<Router>
  <Routes>
    <Route path="/" element={<TeacherForm />} />
    <Route path="/mo" element={<OwnerMo />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
</Router>
```

---

## 🚀 طريقة التشغيل

### 1) المتطلبات
- Node.js 20+
- مشروع Firebase

### 2) إعداد Firebase
1. أنشئ مشروع Firebase.
2. فعّل **Authentication** (Email/Password).
3. أنشئ **Firestore Database**.
4. أضف Email/Password user للأدمن.

### 3) متغيرات البيئة
أنشئ `.env`:
```env
# Firebase
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id

# Router (اختياري — true لو عايز HashRouter)
VITE_USE_HASH_ROUTER=false
```

### 4) Installation
```bash
cd E:\renewal-form
npm install
npm run dev      # http://localhost:5173
```

### 5) Production Build
```bash
npm run build       # → dist/
npm run preview     # معاينة
```

### 6) Deploy
عندك 3 خيارات (الإعدادات جاهزة):
- **Vercel**: اربط الـ repo — `vercel.json` جاهز.
- **Netlify**: اربط الـ repo — `netlify.toml` جاهز.
- **Firebase Hosting**: `firebase deploy` (الإعدادات في `firebase.json`).

---

## 📝 أوامر مفيدة

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Vite production build |
| `npm run preview` | معاينة build |
| `npm run lint` | ESLint check |

---

## 📅 آخر تعديل

**2026-05-10**

---

## ⚠️ ملاحظات

- **أبسط مشروع في الـ batch ده** — صفحتين + Firebase.
- **`renewal-form` ليه نسخة مكررة** في `the game/renewal-form/` (نفس الـ mtime تقريباً — ممكن يكون نفس المشروع). ده الأحدث.
- الـ title: "استمارة تجديد العقود"
- **HashRouter vs BrowserRouter**: لو على استضافة static (Firebase Hosting)، استخدم `VITE_USE_HASH_ROUTER=true` عشان deep links تشتغل بدون server config.
- **مفيش README** سابقاً — ده أول توثيق ليه.