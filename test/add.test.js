import test from "node:test";
import assert from "node:assert/strict";
import { add } from "../src/add.js";

test("足し算", () => {
  assert.equal(add(1, 2), 3);
});
