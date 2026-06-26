import { describe, expect, it } from 'vitest';
import { v4 as uuidv4 } from 'uuid';

describe('outbox clientUuid', () => {
  it('generates unique client uuids', () => {
    const a = uuidv4();
    const b = uuidv4();
    expect(a).not.toBe(b);
    expect(a).toMatch(/^[0-9a-f-]{36}$/);
  });
});
