/**
 * MT5 provider adapter boundary.
 *
 * MetaTrader 5 is trading software, not a single universal public account-provisioning API.
 * Connect a licensed broker/prop infrastructure provider (or approved manager bridge) here.
 * Never collect or expose a trader's MT5 master password in the Fundingpays browser app.
 */
export type Mt5ProvisionRequest = { challengeId: string; accountSizeUsd: number; userEmail: string };
export type Mt5ProvisionResult = { login: string; server: string };
export async function provisionMt5Account(_input: Mt5ProvisionRequest): Promise<Mt5ProvisionResult> {
  if (process.env.MT5_PROVIDER === "manual") {
    throw new Error("MT5 is in manual mode. Configure a licensed MT5 provider before automated account creation.");
  }
  // Implement provider-specific authenticated API calls here after provider documentation,
  // API credentials, account groups, symbols, leverage and risk rules are confirmed.
  throw new Error("MT5 provider adapter is not configured. No account has been created.");
}
