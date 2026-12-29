const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(
    calculate("Maps", "Trail Club", "Organization", "https://trail.example/").data["@type"],
    "Article",
  ));
test("author type", () =>
  assert.equal(calculate("a", "b", "Person", "https://a.example/").data.author["@type"], "Person"));
test("invalid calendar date", () =>
  assert.equal(calculate("a", "b", "Person", "https://a.example/", "2025-02-29").text, ""));
test("optional date", () =>
  assert.ok(!("datePublished" in calculate("a", "b", "Person", "https://a.example/").data)));
test("escaped angle brackets round trip", () => {
  const out = calculate("<sample>", "a", "Person", "https://a.example/");
  assert.ok(!out.text.includes("<"));
  assert.equal(JSON.parse(out.text).headline, "<sample>");
});
