import assert from "node:assert/strict";
import test from "node:test";

import {
  isGoogleMapsEmbedUrl,
  validateGoogleMapsUrl,
} from "../src/cms/google-maps-url.ts";

test("accepts reviewed Google Maps embed and destination URLs", () => {
  assert.equal(
    validateGoogleMapsUrl("https://www.google.com/maps/embed?pb=example"),
    true,
  );
  assert.equal(
    validateGoogleMapsUrl("https://maps.app.goo.gl/6E32H7MQPePkSWtc6"),
    true,
  );
  assert.notEqual(validateGoogleMapsUrl("https://example.com/map"), true);
  assert.notEqual(validateGoogleMapsUrl("http://maps.app.goo.gl/example"), true);
});

test("distinguishes embeddable maps from external destinations", () => {
  assert.equal(
    isGoogleMapsEmbedUrl("https://www.google.com/maps/embed?pb=example"),
    true,
  );
  assert.equal(
    isGoogleMapsEmbedUrl("https://maps.google.com/maps?q=Delhi&output=embed"),
    true,
  );
  assert.equal(
    isGoogleMapsEmbedUrl("https://maps.app.goo.gl/6E32H7MQPePkSWtc6"),
    false,
  );
});
