// Which machine a space or an agent lives on, and the badge that marks it.
// Pure functions: no herdr / gpui-kit, so node can load them in tests.
// A mod cannot import from outside its own folder, so this file exists in both
// traveler-spaces and traveler-agents. Change both; a test checks they match.

// Theme color names for remote machines. Not orange (blocked), red or the git
// colors of the space rows (ansi1-3), so a badge never reads as a status.
export const BADGE_COLORS = ["ansi6", "ansi5", "ansi4"];

const hash = (s) => [...s].reduce((n, c) => n + c.codePointAt(0), 0);

// This computer: the monitor glyph in the accent color. Another machine: its
// initial on a color picked from its name, so it looks the same in every list.
export function machineBadge(machine) {
  const name = typeof machine === "string" ? machine.trim() : "";
  if (name === "") return { local: true, text: null, color: "accent" };
  return { local: false, text: [...name][0].toUpperCase(), color: BADGE_COLORS[hash(name.toLowerCase()) % BADGE_COLORS.length] };
}

// What to call it in words.
export function machineName(machine) {
  return typeof machine === "string" && machine.trim() !== "" ? machine.trim() : "this computer";
}

// An agent's machine: its space's, else the prefix of a remote address
// ("sazed/t3"); null for this computer.
export function machineOf(agent, spaces) {
  const space = (spaces ?? []).find((s) => s.id === agent?.space);
  if (space) return space.machine ?? null;
  const parts = typeof agent?.address === "string" ? agent.address.split("/") : [];
  return parts.length === 2 && parts[0] !== "" ? parts[0] : null;
}
