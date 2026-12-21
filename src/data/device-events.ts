// Adapter contract for future device integrations. No devices are connected yet.
export type DeviceEvent = {
  id: string;
  deviceId: string;
  source: string;
  recordedAt: string; // ISO 8601 with timezone
  catId: "huahua" | "liuding" | "juzi" | null; // null = shared / identity unknown
} & (
  | {
      kind: "feeding";
      suppliedGrams: number | null;
      consumedGrams: number | null;
    }
  | {
      kind: "drinking";
      milliliters: number | null;
      measurement: "individual" | "shared-device";
    }
  | { kind: "litter"; durationSeconds: number | null; weightKg: number | null }
);
