import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { mg } from '../helpers';

describe('полнота тестов', () => {
  it('у каждого класса рантайма есть свой файл', async () => {
    const MG = await mg();
    const files = new Set(readdirSync('tests/runtime').filter((name) => name.endsWith('.test.ts')).map((name) => name.replace(/\.test\.ts$/, '')));
    for (const name of Object.keys(MG.components)) expect(files.has(name), name).toBe(true);
  });
});
