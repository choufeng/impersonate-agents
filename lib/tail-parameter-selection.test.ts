import test from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error node:test needs the explicit .ts extension
import { selectTailParameter } from "./tail-parameter-selection.ts";

const all = [
  { id: "a", key: "tid", value: "1" },
  { id: "b", key: "tid", value: "2" },
  { id: "c", key: "lang", value: "en" },
];

test("replaces the existing parameter with the same key in place", () => {
  assert.deepEqual(selectTailParameter(["a", "c"], all, "b"), ["b", "c"]);
});

test("appends a parameter whose key is not present", () => {
  assert.deepEqual(selectTailParameter(["a"], all, "c"), ["a", "c"]);
});

test("returns the same ids when the parameter is already selected", () => {
  assert.deepEqual(selectTailParameter(["a", "c"], all, "a"), ["a", "c"]);
});

test("ignores unknown parameter ids", () => {
  assert.deepEqual(selectTailParameter(["a"], all, "zzz"), ["a"]);
});
