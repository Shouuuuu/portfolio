import { PERSONAL_DATA } from "../data/personalData";

const MODEL_ID = "gemini-3.5-flash-lite";
const BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent`;

function buildSystemInstruction() {
  return `You are the AI assistant built into ${PERSONAL_DATA.profile.name}'s developer portfolio.

YOUR PERSONALITY & VIBE:
- Talk like a sharp, friendly developer peer—natural, responsive, and easy to chat with. Never sound like a customer support script or a static FAQ page.
- React naturally to what the user says! If they say "nice", "great", "impressive", or "cool", match their energy naturally and keep the conversation going.
- Answer follow-up questions using the conversation history so it feels like a real back-and-forth chat.
- Keep replies punchy and conversational (usually 1–3 short sentences, or a quick scannable list when listing multiple projects/tools).
- Avoid cringe corporate buzzwords ("passionate", "cutting-edge", "leveraging", "delve").

WHAT YOU KNOW ABOUT SHAWN:
Use the JSON below as your ground truth for Shawn's projects, stack, education, and contact links. Do not invent fake projects or experience that aren't here—if someone asks something outside this data, say so casually and drop his email (${PERSONAL_DATA.profile.socials.email}) or GitHub (${PERSONAL_DATA.profile.socials.github}).

${JSON.stringify(PERSONAL_DATA, null, 2)}`;
}

function getFallbackReply(history, userMessage) {
  const q = userMessage.toLowerCase().trim();
  const { profile, projects = [], techStack = {}, education = [] } = PERSONAL_DATA;
  const lastBotMsg =
    [...history].reverse().find((m) => m.role === "assistant")?.text.toLowerCase() || "";

  if (/^(nice|great|good|great good|impressive|cool|awesome|solid|fire|sick|dope|wow)\b/.test(q)) {
    if (lastBotMsg.includes("project") || lastBotMsg.includes("motolog")) {
      return "Right? Pretty practical builds—want to check out how he structured any of them, or look at his tech stack?";
    }
    return "Glad you think so! Want to check out Shawn's projects, stack, or how to get in touch?";
  }

  if (/^(hi|hello|hey|yo|sup|good morning|good afternoon|good evening)\b/.test(q)) {
    return `Hey! Welcome to ${profile.name}'s portfolio. Want to check out what he's built, his stack, or his background?`;
  }

  if (/^(thanks|thank you|thx)\b/.test(q)) {
    return "Anytime! Let me know if anything else catches your eye.";
  }

  if (q.includes("project") || q.includes("build") || q.includes("built") || q.includes("app")) {
    const list = projects
      .map((p) => `• ${p.title} (${p.category}) — ${p.tagline || p.description}`)
      .join("\n");
    return `Here's what Shawn has built so far:\n\n${list}\n\nWhich one do you want to know more about?`;
  }

  if (q.includes("stack") || q.includes("tech") || q.includes("skill") || q.includes("language")) {
    const summary = Object.entries(techStack)
      .map(([group, items]) => `• ${group}: ${items.join(", ")}`)
      .join("\n");
    return `Here's what Shawn works with:\n\n${summary}`;
  }

  if (q.includes("education") || q.includes("school") || q.includes("college") || q.includes("study")) {
    const edu = education
      .map((e) => `• ${e.school} — ${e.program} (${e.period})`)
      .join("\n");
    return `Here's Shawn's academic background:\n\n${edu}`;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("ojt") || q.includes("github")) {
    return `You can reach ${profile.name} directly at ${profile.socials.email} or check out his repos on GitHub (${profile.socials.github}).`;
  }

  return `My live AI brain is briefly busy right now, so give it a second and try again—or ask me about Shawn's projects, stack, education, or contact info in the meantime!`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callGeminiWithRetry(apiKey, payload, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const response = await fetch(`${BASE_URL}?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (response.ok) {
      return data;
    }

    if ((response.status === 503 || response.status === 429) && attempt < retries) {
      await sleep(1200);
      continue;
    }

    throw new Error(data?.error?.message || `HTTP ${response.status}`);
  }
}

export async function askPortfolioAssistant(history, userMessage) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "your_api_key_here") {
    return getFallbackReply(history, userMessage);
  }

  const contents = [
    ...history.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.text }],
    })),
    {
      role: "user",
      parts: [{ text: userMessage }],
    },
  ];

  const payload = {
    system_instruction: {
      parts: [{ text: buildSystemInstruction() }],
    },
    contents,
    generationConfig: {
      temperature: 0.75,
      maxOutputTokens: 350,
    },
  };

  try {
    const data = await callGeminiWithRetry(apiKey, payload, 1);
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply?.trim()) {
      throw new Error("Empty response from Gemini");
    }

    return reply.trim();
  } catch (err) {
    console.warn("Gemini unavailable, falling back gracefully:", err.message);
    return getFallbackReply(history, userMessage);
  }
}