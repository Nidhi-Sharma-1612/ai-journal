import { hashText } from "../utils/hash.js";
import { analyzeJournalText } from "../services/llmService.js";
import Journal from "../models/Journal.js";
import { redisClient } from "../config/redis.js";
import { createJournalSchema } from "../utils/validation.js";

// Create Journal Entry
export const createJournal = async (req, res) => {
  try {
    const { userId, ambience, text } = req.body;

    if (!userId || !ambience || !text) {
      return res.status(400).json({
        error: "userId, ambience and text are required",
      });
    }
    const validatedData = createJournalSchema.parse(req.body);

    const journal = new Journal(validatedData);

    await journal.save();

    res.status(201).json({
      message: "Journal entry created",
      journal,
    });
  } catch (error) {
    if (error.name === "ZodError") {
      return res.status(400).json({
        error: "Validation failed",
        details: error.errors,
      });
    }

    res.status(500).json({
      error: error.message,
    });
  }
};

// Get Journals by User
export const getJournalsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const journals = await Journal.find({ userId }).sort({ createdAt: -1 });

    res.json(journals);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// Analyze journal by emotion

export const analyzeJournal = async (req, res) => {
  try {
    const { journalId } = req.body;
    const journal = await Journal.findById(journalId);
    const cacheKey = `analysis:${hashText(journal.text)}`;
    let cached = null;

    if (redisClient?.isOpen) {
      cached = await redisClient.get(cacheKey);
    }

    if (cached) {
      return res.json({
        source: "cache",
        analysis: JSON.parse(cached),
      });
    }

    const analysis = await analyzeJournalText(journal.text);

    journal.analysis = analysis;
    await journal.save();

    if (redisClient?.isOpen) {
      await redisClient.set(cacheKey, JSON.stringify(analysis), { EX: 3600 });
    }

    res.json({
      source: "llm",
      analysis,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Get journal Insights
export const getJournalInsights = async (req, res) => {
  try {
    const { userId } = req.params;

    const journals = await Journal.find({ userId });

    if (!journals.length) {
      return res.json({
        totalEntries: 0,
        topEmotion: null,
        mostUsedAmbience: null,
        recentKeywords: [],
      });
    }

    const totalEntries = journals.length;

    // count emotions
    const emotionCount = {};
    const ambienceCount = {};
    const keywords = [];

    journals.forEach((journal) => {
      if (journal.analysis?.emotion) {
        emotionCount[journal.analysis.emotion] =
          (emotionCount[journal.analysis.emotion] || 0) + 1;
      }

      if (journal.ambience) {
        ambienceCount[journal.ambience] =
          (ambienceCount[journal.ambience] || 0) + 1;
      }

      if (journal.analysis?.keywords) {
        keywords.push(...journal.analysis.keywords);
      }
    });

    const topEmotion =
      Object.entries(emotionCount).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

    const mostUsedAmbience =
      Object.entries(ambienceCount).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

    const recentKeywords = [...new Set(keywords)].slice(0, 5);

    res.json({
      totalEntries,
      topEmotion,
      mostUsedAmbience,
      recentKeywords,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
