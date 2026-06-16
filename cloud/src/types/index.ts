export interface Store {
  store_id: string;
  name: string;
  location: string;
  timezone: string;
  created_at: Date;
}

export interface Metric {
  store_id: string;
  camera_id: string;
  occupancy_count: number;
  queue_length?: number;
  avg_dwell_time?: number;
  timestamp: Date;
}

export interface EdgeEvent {
  timestamp_ms: number;
  event_type: "occupancy" | "queue_alert" | "detection" | "anomaly";
  store_id: string;
  camera_id: string;
  occupancy_count?: number;
  queue_length?: number;
  detections?: Detection[];
}

export interface Detection {
  x: number;
  y: number;
  w: number;
  h: number;
  confidence: number;
  class_id: number;
  class_name: string;
}
