import test from "node:test";
import assert from "node:assert/strict";
import { hello } from "../src/greet.js";

test("名前を入れて挨拶する", () => {
  assert.equal(hello("Queue"), "Hello, Queue!");
});
