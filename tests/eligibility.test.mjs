import test from "node:test";
import assert from "node:assert/strict";
import {eligible} from "../src/worker.js";
const base={status:"approved",active:1,starts_at:"2026-01-01T00:00:00.000Z",ends_at:"2027-01-01T00:00:00.000Z",served_impressions:1,max_impressions:10};
test("approved active campaign eligible",()=>assert.equal(eligible(base,"2026-11-16T00:00:00.000Z"),true));
test("paused campaign ineligible",()=>assert.equal(eligible({...base,status:"paused"},"2026-11-16T00:00:00.000Z"),false));
test("capped campaign ineligible",()=>assert.equal(eligible({...base,served_impressions:10},"2026-11-16T00:00:00.000Z"),false));
test("expired campaign ineligible",()=>assert.equal(eligible(base,"2027-02-01T00:00:00.000Z"),false));
