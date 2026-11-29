export interface PublisherConfig {
  domain: string;
  propertyType: "website";
  inventory: { id: string; width: 300; height: 250; pricingModel: "CPM" }[];
  adServer: "built-in";
  deployment: "cloudflare";
  campaignApproval: "manual";
}
function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Expected object");
  return value as Record<string, unknown>;
}
export function parseConfig(input: unknown): PublisherConfig {
  const c = record(input);
  if (typeof c.domain !== "string" || !/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(c.domain)) throw new Error("Invalid domain");
  if (c.propertyType !== "website" || c.adServer !== "built-in" || c.deployment !== "cloudflare" || c.campaignApproval !== "manual") throw new Error("Unsupported configuration");
  if (!Array.isArray(c.inventory) || c.inventory.length !== 1) throw new Error("Exactly one placement required");
  const p = record(c.inventory[0]);
  if (typeof p.id !== "string" || !/^[a-zA-Z0-9_-]{1,64}$/.test(p.id) || p.width !== 300 || p.height !== 250 || p.pricingModel !== "CPM") throw new Error("Unsupported placement");
  return {domain:c.domain.toLowerCase(),propertyType:"website",inventory:[{id:p.id,width:300,height:250,pricingModel:"CPM"}],adServer:"built-in",deployment:"cloudflare",campaignApproval:"manual"};
}
