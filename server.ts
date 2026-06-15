import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GoogleGenAI client helper
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Global server status health-check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API endpoint for hinglish commentary / reviews based on current carbon-cost activity log
app.post("/api/gemini/feedback", async (req, res) => {
  try {
    const { log, stats } = req.body;
    const client = getAIClient();
    
    // Build context-rich prompt reflecting campus / young professional lifestyle
    const prompt = `
You are EcoBuddy, a smart, funny, and direct campus-styled carbon & finance coach for an Indian student or young professional using the "EcoTrack India" app.
Generate a humorous and encouraging review of their daily actions in Hinglish (a mixture of English and Hindi, using slang like "Yaar", "Bhai", "Jugaad", "Loot", "Gazab", "Mast", etc.).

Here is today's logged data:
- Commute: ${log.commuteDistance} km by ${log.transportMode === 'local' ? 'Mumbai Local Train' : log.transportMode === 'auto' ? 'Shared Auto Rickshaw' : log.transportMode === 'bus' ? 'RTC Bus' : 'Walking/Cycling'}
- Electrical consumption: Fan left on for ${log.fanHours} hrs, AC running for ${log.acHours} hrs, and devices charging for ${log.deviceHours} hrs.
- Food: ${log.mealType === 'veg' ? 'Pure Vegetarian meal' : 'Non-Vegetarian meal'}, ${log.orderedOutside ? 'Ordered food from canteen/Swiggy' : 'Ate home-cooked/mess food'}, ${log.foodWaste === 'half' ? 'Wasted half plate of food' : 'Zero plate waste (Clean plate!)'}.
- Shopping/Circularity: Purchased ${log.shoppingCount} items, ${log.raddiSold ? 'Sold Raddi/books' : 'Did not sell any Raddi'}.
- Direct Financial Transactions logged: ${JSON.stringify(stats.expenses || [])}
- Total calculated stats: Daily footprint is ${stats.co2} kg CO2, carbon Green Score is ${stats.greenScore}/100, and standard cash saved is ₹${stats.cashSaved}. Today's total expenses are ₹${stats.totalExpense}.

Provide a response consisting of exactly:
1. "commentary": 3-4 lines of fun critique in Hinglish, advising on how to further reduce CO2 and save money (e.g. studying in the AC central library instead of hostel room, pooling autos, avoiding Swiggy delivery fees). Keep it short (max 100 words), sharp, and highly relatable to a young Indian. Give constructive hacks!
2. "status": A short 3-4 word title encapsulating today's vibe (e.g. "Jugaad Legend", "Swiggy Ka Gulam", "Local Train King", "AC Lover Boy").

Return the response in valid, strict JSON format with properties "commentary" and "status". Do NOT surround the response in markdown blocks like \`\`\`json. Return pure JSON.
`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text?.trim() || "{}";
    res.json(JSON.parse(text));
  } catch (error: any) {
    console.error("Gemini Feedback Server Error:", error);
    res.status(500).json({
      commentary: "Arey yaar! AI Coach thoda thak gaya lagta hai. Clean eating aur walking chalte raho, main thodi der me updates ke saath aata hu!",
      status: "Eco Learner"
    });
  }
});

// API endpoint for generating 3 customized premium "College & Pro Hacks"
app.post("/api/gemini/tips", async (req, res) => {
  try {
    const { log } = req.body;
    const client = getAIClient();

    const prompt = `
You are EcoBuddy. Act as a financial and sustainability coach.
Generate exactly 3 smart campus/office circular-economy hacks tailored for an Indian student or professional based on the following logs:
- Transport Mode: ${log?.transportMode || 'unknown'}
- AC Hours: ${log?.acHours || 0}
- Food Choice: ${log?.mealType || 'unknown'}, Ordered outside: ${log?.orderedOutside ? 'Yes' : 'No'}
- Sold Raddi: ${log?.raddiSold ? 'Yes' : 'No'}

Return exactly a JSON list of 3 items, each item having the structure:
- "title": Direct, punchy, action-oriented title in English (e.g., "Library Cohort Study", "Shared Rickshaw Union", "Raddi Junk Bounty", "BALTI Bath Masterclass", "Canteen Cup Refund")
- "description": 1-2 sentences of professional yet accessible insights on how it saves both carbon (CO2) and budget cash (INR) specifically. Mention specific numbers if relevant.
- "icon": A single fitting emoji.

Response must be valid, strict JSON. Do NOT wrap in markdown \`\`\`.
`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text?.trim() || "[]";
    res.json(JSON.parse(text));
  } catch (error: any) {
    console.error("Gemini Tips Server Error:", error);
    // Fallback standard Indian college hacks if API is down
    res.json([
      {
        title: "Central AC Library Jugaad",
        description: "Study in the central library instead of running a personal cooler/AC. You save ₹40/day in hostel electricity bills and cut 1.5kg of daily CO2.",
        icon: "📚"
      },
      {
        title: "Shared Auto Union",
        description: "Pool your auto-rickshaw with 3 other hostelites rather than booking solo cabs. It reduces your travel fare by 75% and partitions transport load.",
        icon: "🛺"
      },
      {
        title: "Old Journals Circularity",
        description: "Host a junior-senior textbook buyback or sell outdated assignments to the local Raddi Bhandar to reclaim ₹200 and recycle paper fibers.",
        icon: "📦"
      }
    ]);
  }
});

// Serve static React files and Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[EcoTrack India Server] Running smoothly on port ${PORT}`);
  });
}

startServer();
