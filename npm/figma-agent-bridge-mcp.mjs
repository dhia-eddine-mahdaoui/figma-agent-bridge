#!/usr/bin/env node
// npx entry point. Keeps pairing state in ~/.figma-local-bridge/state (shared with
// the bootstrap install and the Claude Desktop bundle) instead of the npx cache.
import {homedir} from 'node:os'
import {join} from 'node:path'
process.env.FIGMA_BRIDGE_DATA_DIR ||= join(homedir(), '.figma-local-bridge', 'state')
await import('./mcp.mjs')
