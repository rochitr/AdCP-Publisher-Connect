import {describe,it,expect} from "vitest";
import {parseConfig} from "../src/core/config";
import {readiness} from "../src/core/readiness";
const valid={domain:"publisher.example",propertyType:"website",inventory:[{id:"sidebar",width:300,height:250,pricingModel:"CPM"}],adServer:"built-in",deployment:"cloudflare",campaignApproval:"manual"};
describe("foundation",()=>{
it("parses supported configuration",()=>expect(parseConfig(valid).domain).toBe("publisher.example"));
it("rejects unsupported properties",()=>expect(()=>parseConfig({...valid,propertyType:"app"})).toThrow());
it("rejects automatic approvals",()=>expect(()=>parseConfig({...valid,campaignApproval:"automatic"})).toThrow());
it("never authorizes launch",()=>expect(readiness({ownership:"passed"})).toMatchObject({completed:1,total:6,launchAuthorized:false}));
});
