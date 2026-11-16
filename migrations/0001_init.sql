CREATE TABLE IF NOT EXISTS placements (
 id TEXT PRIMARY KEY,
 publisher_domain TEXT NOT NULL,
 width INTEGER NOT NULL,
 height INTEGER NOT NULL,
 active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS campaigns (
 id TEXT PRIMARY KEY,
 name TEXT NOT NULL,
 status TEXT NOT NULL CHECK(status IN ('draft','approved','paused')),
 starts_at TEXT NOT NULL,
 ends_at TEXT NOT NULL,
 max_impressions INTEGER NOT NULL CHECK(max_impressions >= 0),
 served_impressions INTEGER NOT NULL DEFAULT 0 CHECK(served_impressions >= 0)
);
CREATE TABLE IF NOT EXISTS creatives (
 id TEXT PRIMARY KEY,
 campaign_id TEXT NOT NULL REFERENCES campaigns(id),
 placement_id TEXT NOT NULL REFERENCES placements(id),
 image_url TEXT NOT NULL,
 destination_url TEXT NOT NULL,
 alt_text TEXT NOT NULL,
 active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS ad_decisions (
 id TEXT PRIMARY KEY,
 creative_id TEXT NOT NULL REFERENCES creatives(id),
 campaign_id TEXT NOT NULL REFERENCES campaigns(id),
 placement_id TEXT NOT NULL REFERENCES placements(id),
 issued_at TEXT NOT NULL,
 impression_at TEXT,
 click_at TEXT
);
CREATE INDEX IF NOT EXISTS decisions_campaign ON ad_decisions(campaign_id);
CREATE INDEX IF NOT EXISTS creatives_placement ON creatives(placement_id);
