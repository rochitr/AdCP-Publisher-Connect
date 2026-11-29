// Internal contracts only, not official AdCP schemas or implemented services.
export interface DeliveryAdapter {
  health(): Promise<"unknown" | "passed" | "failed">;
}
export interface SellerAdapter {
  protocolVersion: string;
  health(): Promise<"unknown" | "passed" | "failed">;
}
