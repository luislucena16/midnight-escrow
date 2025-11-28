import type { Logger } from "pino";

// Minimal console-based logger for the dApp that satisfies the pino Logger shape
export const logger = {
  level: "info",
  levelVal: 30,
  version: "0",
  trace: console.debug.bind(console),
  debug: console.debug.bind(console),
  info: console.info.bind(console),
  warn: console.warn.bind(console),
  error: console.error.bind(console),
  fatal: console.error.bind(console),
  silent: console.info.bind(console),
  child: () => logger,
  bindings: () => ({}),
  isLevelEnabled: () => true,
} as unknown as Logger;
