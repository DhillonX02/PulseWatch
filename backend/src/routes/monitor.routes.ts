import { Router } from "express";

import {
  getMonitors,
  getMonitor,
  addMonitor,
  editMonitor,
  removeMonitor,
} from "../controllers/monitor.controller";

import { validate } from "../middleware/validate.middleware";

import {
  createMonitorSchema,
  updateMonitorSchema,
} from "../validators/monitor.validator";

const router = Router();

router.get("/", getMonitors);

router.get("/:id", getMonitor);

router.post("/", validate(createMonitorSchema), addMonitor);

router.patch("/:id", validate(updateMonitorSchema), editMonitor);

router.delete("/:id", removeMonitor);

export default router;