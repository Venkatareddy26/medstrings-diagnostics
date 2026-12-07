import test from "node:test";
import assert from "node:assert/strict";
import { serializePageData } from "./pageData.js";

test("bootstrap JSON cannot break out of its non-executable script element", () => {
  const data = {
    name: '</script><script>alert("x")</script>&\u2028\u2029',
    price: 970,
  };
  const serialized = serializePageData(data);
  assert.doesNotMatch(serialized, /[<>&\u2028\u2029]/);
  assert.deepEqual(JSON.parse(serialized), data);
});
