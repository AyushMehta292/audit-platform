import { Injectable } from '@nestjs/common';

@Injectable()
export class SyncService {
  pushPlaceholder() {
    return {
      receipts: [],
      message: 'Sync push scaffolded — idempotent via clientUuid + SyncOutboxReceipt',
    };
  }

  pullPlaceholder(since?: string) {
    return {
      since: since ?? null,
      assignments: [],
      submissions: [],
      message: 'Sync pull scaffolded',
    };
  }
}
