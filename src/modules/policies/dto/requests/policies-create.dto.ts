import { INSURANCE_TYPES } from '../../enum/inusrance-types.enum.js';

// Создание страховки в DB
export class PoliciesCreateDto {
  type: INSURANCE_TYPES;
  holderId: number;
  agentId: number;
  coverage: number;
  issuedAt: Date;
  expiresAt: Date;
}
