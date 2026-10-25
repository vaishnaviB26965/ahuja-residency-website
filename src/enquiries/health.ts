export type EnquiryHealth = {
  pending: number;
  unknown: number;
  interrupted: number;
  rejected: number;
  maintenance: number;
  overdue: number;
  heartbeatAgeSeconds: number | null;
};

/** Live traffic requires recent recovery; supervised synthetic tests use manual recovery. */
export function enquiryHealthReady(health: EnquiryHealth, requireRecentHeartbeat = true) {
  return (!requireRecentHeartbeat || (health.heartbeatAgeSeconds !== null && health.heartbeatAgeSeconds >= 0 && health.heartbeatAgeSeconds <= 300)) &&
    health.unknown === 0 && health.interrupted === 0 && health.rejected === 0 && health.overdue === 0;
}
