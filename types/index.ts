export type StatusState = "active" | "idle" | "standby";

export interface PhoneProfile {
  id: string;
  name: string;
  number: string;
  activityScore: number;
  tags: string[];
  aliases: string[];
  lastSeen: {
    location: string;
    timestamp: string;
    coordinates: [number, number];
  };
  status: StatusState;
  notes: string[];
  movementTrail: [number, number][];
}

export type CameraStatus = "operational" | "standby" | "offline";

export interface CameraFeed {
  id: string;
  name: string;
  location: string;
  url: string;
  status: CameraStatus;
  type: "static" | "drone" | "timelapse";
  tags: string[];
}
