# SportUp - Gemini 3 Hackathon Edition

A "Vibe Coding" mobile-first web app for social sports, powered by **Google Gemini 3 Pro**.

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env.local` file in the root directory and add your Google AI Studio API Key:
```env
GOOGLE_API_KEY=your_gemini_api_key_here
```
> **Note:** Without this key, the "Magic Create" feature will not work.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser (mobile view recommended).

## 🏆 Key Features for Judges

### 1. Judge-First Login
- Go to the **Login** page.
- Click **"Login as Demo Judge"**.
- This bypasses OAuth and simulates a logged-in session ("Judge Alice").

### 2. Magic Create (Multimodal)
- Click the **"+" FAB** on the home page.
- Upload a sports poster image OR type a loose description (e.g., "Basketball next friday at 8pm").
- Watch **Gemini** auto-fill the structured form in seconds.

### 3. Frictionless Join & Pay
- Publish your event.
- Click **"Join Game"**.
- As a Judge user, you'll see a **"Demo Pay"** button.
- Click it to see the confetti celebration and get the WhatsApp link!

## 🛠️ Tech Stack
- **Framework:** Next.js 14 (App Router)
- **AI:** Google Generative AI SDK (Gemini 1.5 Flash for speed/demo)
- **UI:** Tailwind CSS + shadcn/ui + Framer Motion
- **Auth/DB:** Mock Implementation for Hackathon Stability
