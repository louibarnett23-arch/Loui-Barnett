import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { siteConfig } from "../data/site.ts";
import { privacyDocument, formatLegalText } from "../data/legal.ts";
import {
  validatePages,
  calculateEstimate,
  getServicePriceSummary,
  formatUsd,
} from "./pricing.ts";

describe("siteConfig contact details", () => {
  it("uses the updated Newark, Delaware address", () => {
    assert.equal(siteConfig.address.line1, "131 Continental Dr, Suite 305");
    assert.equal(siteConfig.address.line2, "Newark, 19713, Delaware, United States");
  });

  it("uses the updated telephone number", () => {
    assert.equal(siteConfig.phoneDisplay, "+1 (302) 262-1083");
  });

  it("embeds the updated address in Privacy Policy Clause 1 and exported text", () => {
    const clause1 = privacyDocument.clauses[0]?.paragraphs[0]?.text ?? "";
    assert.match(clause1, /131 Continental Dr, Suite 305, Newark, 19713, Delaware, United States/);
    const exported = formatLegalText(privacyDocument);
    assert.match(exported, /131 Continental Dr, Suite 305, Newark, 19713, Delaware, United States/);
  });
});

describe("pricing and estimator logic", () => {
  it("validates page counts and enforces the 100-page billing minimum", () => {
    assert.deepEqual(validatePages(""), {
      ok: false,
      error: "Enter your total page count.",
    });
    assert.deepEqual(validatePages("abc"), {
      ok: false,
      error: "Use whole numbers only, for example 240.",
    });
    assert.deepEqual(validatePages("5"), {
      ok: false,
      error: "Enter at least 10 pages.",
    });
    assert.deepEqual(validatePages("3000"), {
      ok: false,
      error: "For more than 2,500 pages, please request a custom quotation.",
    });
    assert.deepEqual(validatePages("50"), {
      ok: true,
      pages: 50,
      billablePages: 100,
    });
    assert.deepEqual(validatePages("240"), {
      ok: true,
      pages: 240,
      billablePages: 240,
    });
  });

  it("calculates estimates accurately for each service type", () => {
    const pub = calculateEstimate("publishing", { pages: "200" });
    assert.equal(pub.ok, true);
    if (pub.ok) {
      assert.equal(pub.estimate.totalUsd, 400);
    }

    const trans = calculateEstimate("translation-publication", {
      pages: "100",
      languageId: "spanish",
    });
    assert.equal(trans.ok, true);
    if (trans.ok) {
      assert.equal(trans.estimate.totalUsd, 1799);
      assert.equal(trans.estimate.customQuoteRequired, false);
    }

    const transOther = calculateEstimate("translation-publication", {
      pages: "100",
      languageId: "other",
    });
    assert.equal(transOther.ok, true);
    if (transOther.ok) {
      assert.equal(transOther.estimate.totalUsd, 200);
      assert.equal(transOther.estimate.customQuoteRequired, true);
    }

    const cover = calculateEstimate("custom-cover-art", { coverId: "digital-art" });
    assert.equal(cover.ok, true);
    if (cover.ok) {
      assert.equal(cover.estimate.totalUsd, 799);
    }
  });

  it("formats currency and service summary labels", () => {
    assert.equal(formatUsd(2999), "$2,999");
    assert.deepEqual(getServicePriceSummary("website-creation"), {
      label: "Fixed price",
      amount: "$2,999",
    });
    assert.deepEqual(getServicePriceSummary("custom-cover-art"), {
      label: "Price range",
      amount: "$499 \u2013 $799",
    });
  });
});
