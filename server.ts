import "dotenv/config";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import express from "express";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const IS_PROD = process.env.NODE_ENV === "production";
const CACHE_DIR = path.resolve(process.cwd(), ".tts-cache");

if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

const apiKey = process.env.GEMINI_API_KEY;

// Dedicated module-scope audio client using v1beta for Gemini 3.8 TTS models.
const audioAi = new GoogleGenAI({
  apiKey: apiKey || "",
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ALLOWED_VOICES = new Set(["Kore", "Zephyr", "Puck", "Charon", "Fenrir"]);
const memoryCache = new Map<string, Buffer>();
const inFlight = new Map<string, Promise<Buffer>>();

function makeCacheKey(text: string, voice: string, style: string): string {
  return crypto
    .createHash("sha256")
    .update(`${voice}|${style}|${text}`)
    .digest("hex");
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function synthesizeVietnameseSpeech(
  text: string,
  voice: string,
  style: string
): Promise<Buffer> {
  const key = makeCacheKey(text, voice, style);
  const memHit = memoryCache.get(key);
  if (memHit) {
    return memHit;
  }

  const diskPath = path.join(CACHE_DIR, `${key}.wav`);
  if (fs.existsSync(diskPath)) {
    const buf = fs.readFileSync(diskPath);
    if (buf.length > 44) {
      memoryCache.set(key, buf);
      return buf;
    }
  }

  const existing = inFlight.get(key);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const interaction = await audioAi.interactions.create({
          model: "gemini-3.8-flash-lite-tts",
          input: [
            {
              type: "text",
              text,
              annotations: [
                {
                  type: "speech_metadata",
                  style,
                },
              ],
            },
          ],
          response_format: { type: "audio" },
          generation_config: {
            speech_config: [
              {
                language: "vi-VN",
                voice,
              },
            ],
          },
          store: false,
        });

        const base64Audio = interaction.output_audio?.data;
        if (!base64Audio) {
          throw new Error("TTS response did not contain audio data");
        }
        const wavBuffer = Buffer.from(base64Audio, "base64");
        memoryCache.set(key, wavBuffer);
        try {
          fs.writeFileSync(diskPath, wavBuffer);
        } catch {
          // Non-fatal disk cache write failure
        }
        return wavBuffer;
      } catch (err) {
        lastError = err;
        if (attempt === 0) {
          await sleep(600);
        }
      }
    }
    throw lastError;
  })();

  inFlight.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlight.delete(key);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  app.get("/api/tts/status", (_req, res) => {
    res.json({
      configured: Boolean(process.env.GEMINI_API_KEY),
      model: "gemini-3.8-flash-lite-tts",
    });
  });

  app.post("/api/tts", async (req, res) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "GEMINI_API_KEY is not configured on the server.",
      });
      return;
    }

    const rawText = typeof req.body?.text === "string" ? req.body.text.trim() : "";
    if (!rawText) {
      res.status(400).json({ error: "Missing narration text." });
      return;
    }
    if (rawText.length > 700) {
      res.status(400).json({ error: "Narration text exceeds maximum length." });
      return;
    }

    const requestedVoice =
      typeof req.body?.voice === "string" ? req.body.voice.trim() : "Kore";
    const voice = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : "Kore";

    const rawStyle =
      typeof req.body?.style === "string" ? req.body.style.trim() : "";
    const style =
      rawStyle && rawStyle.length <= 240
        ? rawStyle
        : "Warm, cheerful, expressive Vietnamese middle school teacher narrating an animated math story clearly and naturally for 7th grade students. Moderate pace, clear pronunciation of numbers and math terms.";

    try {
      const wavBuffer = await synthesizeVietnameseSpeech(rawText, voice, style);
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Content-Length", String(wavBuffer.length));
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.status(200).send(wavBuffer);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to synthesize speech";
      console.error("[TTS Error]", message);
      res.status(502).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== "true",
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
