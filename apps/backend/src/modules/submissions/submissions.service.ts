import { Injectable } from '@nestjs/common';

@Injectable()
export class SubmissionsService {
  listPlaceholder() {
    return { items: [], message: 'Submissions module scaffolded' };
  }

  createPlaceholder() {
    return { message: 'Submission creation scaffolded — supports clientUuid idempotency' };
  }

  submitPlaceholder() {
    return { message: 'Submit for approval scaffolded — requires selfie + remark' };
  }
}
