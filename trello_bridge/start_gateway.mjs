#!/usr/bin/env node
/**
 * DEPRECATED (2026-05-16): Trello gateway runs in Docker (`trello-gateway` / openclaw-trello-gateway-1).
 * Do not start trello_gateway.mjs in the main container.
 *
 * Overdue detection: built into the gateway container (every 15 min).
 * See: workspace-marcos/trello-refactor/trello_production_architecture.md
 */
console.error('[start_gateway.mjs] DEPRECATED — use Docker service trello-gateway. Exiting.');
process.exit(0);
