export type Check = "ownership" | "inventory" | "database" | "adServer" | "adcp" | "security";
export type State = "unknown" | "passed" | "failed";
export type Evidence = Partial<Record<Check, State>>;
export const checks: readonly Check[] = ["ownership","inventory","database","adServer","adcp","security"];
// Pure presentation helper only; caller must obtain evidence from trusted backend checks.
export function readiness(evidence: Evidence) {
  const missions = checks.map(id => ({id,state:evidence[id] ?? "unknown"}));
  return {missions, completed:missions.filter(m=>m.state==="passed").length, total:checks.length, launchAuthorized:false as const};
}
