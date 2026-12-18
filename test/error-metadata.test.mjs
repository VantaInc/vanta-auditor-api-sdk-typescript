import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);

for (const [format, load] of [
  ["esm", (file) => import(`../dist/esm/${file}`)],
  ["commonjs", (file) => require(`../dist/commonjs/${file}`)],
]) {
  const { json, jsonErr, match } = await load("lib/matchers.js");
  const { OutboundError, OutboundError$inboundSchema } = await load(
    "models/errors/outbounderror.js",
  );
  const { ResponseValidationError } = await load(
    "models/errors/responsevalidationerror.js",
  );

  test(`${format} outbound errors retain documented payload fields`, async () => {
    const payload = { message: "Invalid input" };
    const request = new Request("https://example.test");
    const response = Response.json(payload, { status: 400 });
    const [result] = await match(jsonErr(400, OutboundError$inboundSchema))(
      response,
      request,
    );

    assert.equal(result.ok, false);
    assert.ok(result.error instanceof OutboundError);
    assert.equal(result.error.message, payload.message);
    assert.equal(result.error.statusCode, 400);
    assert.deepEqual(result.error.data$, payload);
    assert.deepEqual(JSON.parse(result.error.body), payload);
  });

  test(`${format} error validation diagnostics contain the response payload`, async () => {
    const payload = { message: 10 };
    const request = new Request("https://example.test");
    const response = Response.json(payload, { status: 400 });
    const [result] = await match(jsonErr(400, OutboundError$inboundSchema))(
      response,
      request,
      { extraFields: { HttpMeta: { Request: request, Response: response } } },
    );

    assert.equal(result.ok, false);
    assert.ok(result.error instanceof ResponseValidationError);
    assert.equal(result.error.statusCode, 400);
    assert.deepEqual(result.error.rawValue, payload);
  });

  test(`${format} success matchers still receive HTTP metadata`, async () => {
    const payload = { id: "example" };
    const request = new Request("https://example.test");
    const response = Response.json(payload);
    const HttpMeta = { Request: request, Response: response };
    const expected = { Result: payload, HttpMeta };
    const [result] = await match(json(200, { parse: (value) => value }))(
      response,
      request,
      { resultKey: "Result", extraFields: { HttpMeta } },
    );

    assert.deepEqual(result, { ok: true, value: expected });
  });
}
