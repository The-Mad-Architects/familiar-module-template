/**
 * My Module — [describe what it does]
 *
 * Connection Standard v1 module for Familiar.
 * See: https://github.com/The-Mad-Architects/familiar
 */

import { manifest } from './manifest.js';
export { manifest };

let log = null;
let db = null;

/**
 * Called by ModuleHost during startup. Receives dependencies.
 * @param {object} deps
 * @param {object} deps.log - Pino logger scoped to this module
 * @param {function} deps.get - Get a capability (e.g., deps.get('brain.db'))
 */
export function start(deps) {
  log = deps.log;
  db = deps.get('brain.db');
  log.info('My module started');
  // TODO: your initialization logic here
}

/**
 * Called during graceful shutdown.
 */
export function stop() {
  log?.info('My module stopped');
  db = null;
  log = null;
}

/**
 * Health check — called periodically by ModuleHost.
 * Return { ok: true/false, detail: 'description' }
 */
export function health() {
  return { ok: true, detail: 'running' };
}

// --- Your module's capabilities go below ---
// Export functions that implement the capabilities declared in manifest.provides

/**
 * Example capability function.
 * Other modules can call this via deps.get('my.capability').doSomething()
 */
export function doSomething(input) {
  log?.info({ input }, 'doing something');
  return { result: 'done', input };
}
