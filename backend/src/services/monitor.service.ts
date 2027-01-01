import { randomUUID } from "node:crypto";

export type MonitorStatus = "UP" | "DOWN" | "UNKNOWN";

export interface Monitor {
  id: string;
  name: string;
  url: string;
  status: MonitorStatus;
  interval: number;
}

interface CreateMonitorInput {
  name: string;
  url: string;
  interval: number;
}

type UpdateMonitorInput = Partial<CreateMonitorInput>;

// Temporary in-memory storage.
// Later, this will be replaced with PostgreSQL queries.
const monitors: Monitor[] = [
  {
    id: "1",
    name: "Production API",
    url: "https://api.example.com",
    status: "UP",
    interval: 60,
  },
  {
    id: "2",
    name: "Payment API",
    url: "https://payment.example.com",
    status: "DOWN",
    interval: 60,
  },
];

// READ: Get all monitors
export const getAllMonitors = async (): Promise<Monitor[]> => {
  return monitors;
};

// READ: Get one monitor by ID
export const getMonitorById = async (
  id: string
): Promise<Monitor | null> => {
  return monitors.find((monitor) => monitor.id === id) ?? null;
};

// CREATE: Add a new monitor
export const createMonitor = async (
  data: CreateMonitorInput
): Promise<Monitor> => {
  const newMonitor: Monitor = {
    id: randomUUID(),
    name: data.name,
    url: data.url,
    interval: data.interval,
    status: "UNKNOWN",
  };

  monitors.push(newMonitor);

  return newMonitor;
};

// UPDATE: Update an existing monitor
export const updateMonitor = async (
  id: string,
  data: UpdateMonitorInput
): Promise<Monitor | null> => {
  const monitor = monitors.find((item) => item.id === id);

  if (!monitor) {
    return null;
  }

  Object.assign(monitor, data);

  return monitor;
};

// DELETE: Remove a monitor
export const deleteMonitor = async (id: string): Promise<boolean> => {
  const index = monitors.findIndex((monitor) => monitor.id === id);

  if (index === -1) {
    return false;
  }

  monitors.splice(index, 1);

  return true;
};