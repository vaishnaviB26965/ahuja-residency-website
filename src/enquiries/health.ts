export type EnquiryHealth = {
  pending: number;
  unknown: number;
  interrupted: number;
  rejected: number;
  maintenance: number;
  overdue: number;
  heldStaffMail: number;
  overdueHeldStaffMail: number;
  heartbeatAgeSeconds: number | null;
};

/** Live traffic requires recent recovery; supervised synthetic tests use manual recovery. */
export function enquiryHealthReady(health: EnquiryHealth, requireRecentHeartbeat = true) {
  return (!requireRecentHeartbeat || (health.heartbeatAgeSeconds !== null && health.heartbeatAgeSeconds >= 0 && health.heartbeatAgeSeconds <= 300)) &&
    health.unknown === 0 && health.interrupted === 0 && health.rejected === 0 && health.overdue === 0;
}

/** Production may accept new work while an isolated staff send awaits reconciliation. */
export function enquiryAcceptanceReady(health: EnquiryHealth) {
  if (!Number.isSafeInteger(health.heldStaffMail) || health.heldStaffMail < 0 ||
    !Number.isSafeInteger(health.overdueHeldStaffMail) || health.overdueHeldStaffMail < 0 ||
    health.overdueHeldStaffMail > health.heldStaffMail) return false;
  return enquiryHealthReady({ ...health,
    unknown: health.unknown - health.heldStaffMail,
    overdue: health.overdue - health.overdueHeldStaffMail,
  });
}
