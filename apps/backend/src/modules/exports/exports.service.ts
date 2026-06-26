import { Injectable } from '@nestjs/common';

@Injectable()
export class ExportsService {
  createPlaceholder() {
    return { message: 'Export job enqueued (BullMQ) — PDF/XLSX by form/user/admin' };
  }

  getStatusPlaceholder() {
    return { status: 'pending', message: 'Export status scaffolded' };
  }
}
