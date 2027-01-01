import test from "node:test";
import assert from "node:assert/strict";
import { welcome } from "../src/welcome.js";

test("歓迎の文を返す", () => {
  assert.equal(welcome("Queue"), "Hello, Queue! ようこそ。");
});
