import { Injectable } from '@nestjs/common';

@Injectable()
export class FormsService {
  listPlaceholder() {
    return { items: [], message: 'Forms module scaffolded' };
  }

  createPlaceholder() {
    return { message: 'Form creation scaffolded — implement with bilingual schema' };
  }
}
