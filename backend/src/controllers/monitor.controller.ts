import { Request, Response, NextFunction } from "express";

import {
  getAllMonitors,
  getMonitorById,
  createMonitor,
  updateMonitor,
  deleteMonitor,
} from "../services/monitor.service";

// GET /api/monitors
export const getMonitors = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const monitors = await getAllMonitors();

    res.status(200).json({
      success: true,
      count: monitors.length,
      data: monitors,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/monitors/:id
export const getMonitor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const monitor = await getMonitorById(req.params.id as string);

    if (!monitor) {
      res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: monitor,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/monitors
export const addMonitor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const monitor = await createMonitor(req.body);

    res.status(201).json({
      success: true,
      message: "Monitor created successfully",
      data: monitor,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/monitors/:id
export const editMonitor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const monitor = await updateMonitor(req.params.id as string, req.body);

    if (!monitor) {
      res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Monitor updated successfully",
      data: monitor,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/monitors/:id
export const removeMonitor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const deleted = await deleteMonitor(req.params.id as string);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
      return;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};