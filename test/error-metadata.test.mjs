import assert from "node:assert/strict";
import test from "node:test";

import { jsonErr, match } from "../dist/esm/lib/matchers.js";
import {
  OutboundError,
  OutboundError$inboundSchema,
} from "../dist/esm/models/errors/outbounderror.js";
import { ResponseValidationError } from "../dist/esm/models/errors/responsevalidationerror.js";

test("typed HTTP errors retain their payload and response diagnostics", async () => {
  const body = JSON.stringify({ message: "Upload unavailable" });
  const request = new Request("https://example.invalid");
  const response = new Response(body, {
    status: 409,
    headers: { "content-type": "application/json" },
  });

  const [result] = await match(jsonErr(409, OutboundError$inboundSchema))(
    response,
    request,
  );
  assert.equal(result.ok, false);
  assert.ok(result.error instanceof OutboundError);
  assert.deepEqual(result.error.data$, { message: "Upload unavailable" });
  assert.equal(result.error.statusCode, 409);
  assert.equal(result.error.body, body);
  assert.equal(result.error.rawResponse, response);
});

test("response validation errors retain only the decoded response payload", async () => {
  const payload = { message: 42 };
  const request = new Request("https://example.invalid");
  const response = new Response(JSON.stringify(payload), {
    status: 422,
    headers: { "content-type": "application/json" },
  });

  const [result] = await match(jsonErr(422, OutboundError$inboundSchema))(
    response,
    request,
    { extraFields: { HttpMeta: { Request: request, Response: response } } },
  );
  assert.equal(result.ok, false);
  assert.ok(result.error instanceof ResponseValidationError);
  assert.deepEqual(result.error.rawValue, payload);
  assert.equal(result.error.statusCode, 422);
  assert.equal(result.error.rawResponse, response);
});
