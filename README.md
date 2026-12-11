# 🍳 CHEF — AI Cooking Assistant

**CHEF** is a mobile-first Progressive Web App (PWA) that turns whatever ingredients you have in your fridge into structured, step-by-step recipes—complete with dynamic portion scaling, built-in step timers, and offline local persistence.

🔗 **Live Demo:** [chefaiassistant.vercel.app](https://chefaiassistant.vercel.app)

---

## ✨ Key Features

- **Ingredient-First Recipe Generation:** Pick from categorized ingredients (Dairy, Meat & Fish, Vegetables, Fruits, etc.) or add custom items, select your craving, and tailor instructions to your cooking skill level (*Beginner*, *Intermediate*, *Advanced*).
- **Local-First Caching (0-Token Repeat Lookups):** Generated recipes are automatically saved on the user's device (`localStorage`) with similarity matching, enabling instant retrieval with zero API latency or token cost for repeated searches.
- **Offline Recipe Library:** Dedicated *"My Recipes"* view allowing users to browse, reopen, and manage saved recipes completely offline.
- **Interactive Cooking Mode:** Distraction-free step-by-step execution view with integrated countdown timers for timed cooking stages.
- **Dynamic Portion Scaling:** Automatically recalculates ingredient quantities based on target servings.
- **Installable PWA (Android & iOS):** Configured with a custom Web App Manifest, dynamically generated app icons (`icon.tsx` & `apple-icon.tsx`), and an in-app installation flow (`InstallPwaButton`) so users can install CHEF directly to their home screen without an App Store download.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling & Icons:** Tailwind CSS, Lucide React
- **AI Integration:** Google Gemini API (with model fallback handling & structured JSON validation)
- **PWA & Assets:** Next.js Metadata API (`manifest.ts`, `next/og` dynamic icons)
- **Deployment:** Vercel

---

## 🏗️ Project Structure

```text
├── app/
│   ├── api/generate-recipe/   # Gemini API route with schema validation & fallbacks
│   ├── apple-icon.tsx         # Dynamic 180x180 iOS home screen icon
│   ├── icon.tsx               # Dynamic PWA app icon
│   ├── manifest.ts            # Web App Manifest for standalone mobile execution
│   └── page.tsx               # Main client state & view orchestrator
├── components/
│   ├── ingredient-selector/   # BrandHeader, InstallPwaButton, IngredientPicker, CravingGrid
│   ├── recipe-overview/       # Servings scaler, IngredientsList, back navigation
│   ├── ui/                    # MobileScreenShell wrapper
│   ├── CookingMode.tsx        # Step-by-step cooking view with timers
│   ├── IngredientSelector.tsx # Main input screen
│   ├── RecipeOverview.tsx     # Generated recipe summary screen
│   └── SavedRecipesView.tsx   # Offline saved recipes library
└── lib/
    ├── validations/           # Recipe TypeScript types & schema validation
    └── device-recipe-db.ts    # Client-side localStorage persistence & matching engine
```

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone [https://github.com/Vasil1411/chef.git](https://github.com/Vasil1411/chef.git)
cd chef
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env.local` file in the root directory and add your Google Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

---

## 📱 Installing on Mobile (PWA)

1. Open [chefaiassistant.vercel.app](https://chefaiassistant.vercel.app) on your smartphone.
2. Tap the **Install** button in the top-right header (or use **Browser Menu → Add to Home Screen** on Android / **Share → Add to Home Screen** on iOS Safari).
3. Launch **CHEF** from your home screen for a full-screen, native-like experience with offline recipe access.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).