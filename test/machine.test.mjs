// Run with: node --test test/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BADGE_COLORS, machineBadge, machineName, machineOf } from "../mods/traveler-spaces/machine.js";

test("both mods carry the same machine.js", () => {
  const read = (mod) => readFileSync(new URL(`../mods/${mod}/machine.js`, import.meta.url), "utf8");
  assert.equal(read("traveler-agents"), read("traveler-spaces"));
});

test("this computer gets the local badge", () => {
  for (const m of [null, undefined, "", "  "]) {
    assert.deepEqual(machineBadge(m), { local: true, text: null, color: "accent" });
  }
});

test("a remote machine gets its initial on a badge color", () => {
  const b = machineBadge("sazed");
  assert.equal(b.local, false);
  assert.equal(b.text, "S");
  assert.ok(BADGE_COLORS.includes(b.color));
});

test("a machine's badge is stable and ignores case and spaces", () => {
  assert.deepEqual(machineBadge("sazed"), machineBadge(" Sazed "));
});

test("machineName names this computer", () => {
  assert.equal(machineName(null), "this computer");
  assert.equal(machineName("sazed"), "sazed");
});

test("machineOf reads the agent's space first", () => {
  const spaces = [{ id: "s1", machine: null }, { id: "s2", machine: "sazed" }];
  assert.equal(machineOf({ space: "s2", address: "t1" }, spaces), "sazed");
  assert.equal(machineOf({ space: "s1", address: "t1" }, spaces), null);
});

test("machineOf falls back to a remote address", () => {
  assert.equal(machineOf({ space: "gone", address: "sazed/t3" }, []), "sazed");
  assert.equal(machineOf({ space: "gone", address: "t3" }, []), null);
  assert.equal(machineOf(null, null), null);
});
