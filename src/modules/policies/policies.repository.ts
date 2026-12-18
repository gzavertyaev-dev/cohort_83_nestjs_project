import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import Policy from './policies.entity.js';

@Injectable()
class PoliciesRepository {
  constructor(
    @InjectRepository(Policy)
    private readonly respository: Repository<Policy>,
  ) {}

  // Создать страховку
  async createPolicy(policy: Policy): Promise<Policy> {
    return this.respository.save(policy);
  }

  async findAllActivePolicies(): Promise<Policy[]> {
    return this.respository.find({
      where: { active: true },
      relations: {
        holder: true,
        agent: true,
      },
    });
  }

  async findPolicyById(id: number): Promise<Policy | null> {
    return this.respository.findOne({
      where: { id },
      relations: {
        holder: true,
        agent: true,
      },
    });
  }

  async deletePolicy(id: number): Promise<void> {
    await this.respository.delete(id);
  }

  async checkIsPolicyExists(policy: Policy): Promise<boolean> {
    const { id, active, ...restPolicy } = policy;
    return this.respository.existsBy({ ...restPolicy });
  }
}

export default PoliciesRepository;
