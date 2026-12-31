export const site = {
  name: "HomeRun",
  vendor: "CrossLayer LLC",
  vendorUrl: "https://crosslayer.co.jp",
  url: "https://homerun.crosslayer.co.jp",
  // Never point this at 1.1.0 or earlier: those builds still ask for a licence key.
  // (1.1.0以前はライセンスキーを求めるため、指定しないこと)
  version: "1.3.0",
  license: "MIT",
  repoUrl: "https://github.com/tomohiron907/HomeRun",
  licenseUrl: "https://github.com/tomohiron907/HomeRun/blob/main/LICENSE",
  issuesUrl: "https://github.com/tomohiron907/HomeRun/issues",
  minMacOS: "12.0",
  supportEmail: "support@crosslayer.co.jp",
} as const;

/**
 * Every host the app or this site talks to. The privacy policy is generated
 * from this list rather than written by hand, so a new endpoint cannot be
 * added to the product without the policy going stale in a visible way.
 * (プライバシーポリシーはこの定数から描画する。手書きだと通信先が増えたときに
 *  ポリシーだけ古いまま残るため)
 */
export const endpoints = {
  /** Update manifest polled by the in-app updater. */
  updates: "https://homerun-dl.crosslayer.co.jp/latest.json",
} as const;

export const downloadUrl = `https://homerun-dl.crosslayer.co.jp/HomeRun_${site.version}_universal.dmg`;

export const legal = {
  company: "CrossLayer LLC",
  /** Shown as the effective date on the legal pages. */
  effectiveDate: "2026-12-31",
} as const;
