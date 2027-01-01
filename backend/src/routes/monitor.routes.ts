import { Router } from "express";

import {
  getMonitors,
  getMonitor,
  addMonitor,
  editMonitor,
  removeMonitor,
} from "../controllers/monitor.controller";

const router = Router();

router.get("/", getMonitors);
router.get("/:id", getMonitor);
router.post("/", addMonitor);
router.patch("/:id", editMonitor);
router.delete("/:id", removeMonitor);

export default router;