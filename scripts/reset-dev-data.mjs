#!/usr/bin/env node
// Empties the dev mock's data file (.qaicu-dev-data.json) and its uploaded files
// (.qaicu-dev-files). Only affects mock mode — it never touches a real Qaicu.

import { existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

for (const name of ['.qaicu-dev-data.json', '.qaicu-dev-files']) {
  const path = resolve(process.cwd(), name);
  if (!existsSync(path)) {
    console.log(`  ${name} does not exist — nothing to reset.`);
  } else {
    rmSync(path, { recursive: true });
    console.log(`  Cleared ${name}. Restart the dev server.`);
  }
}
