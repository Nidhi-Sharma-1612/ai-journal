import express from "express";
import {
  createJournal,
  getJournalsByUser,
  analyzeJournal,
  getJournalInsights,
} from "../controllers/journalController.js";

const router = express.Router();

router.post("/", createJournal);
router.post("/analyze", analyzeJournal);
router.get("/insights/:userId", getJournalInsights);
router.get("/:userId", getJournalsByUser);

export default router;
