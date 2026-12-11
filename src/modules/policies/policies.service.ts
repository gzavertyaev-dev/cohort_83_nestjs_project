// Service - это файл, в котором мы происываем бизнес логику нашего
import { Injectable } from '@nestjs/common';

import PolicyRepository from './policies.repository.js';
import Policy from './policies.entity.js';
import UsersService from '../users/users.service.js';
import {
  PoliciesMapper,
  PoliciesCreateDto,
  PoliciesResponseDto,
} from './dto/index.js';
import User from '../users/users.entity.js';

@Injectable()
class PoliciesService {
  constructor(
    private readonly repository: PolicyRepository,
    private readonly usersService: UsersService,
    private readonly mapper: PoliciesMapper,
  ) {}

  async createPolicy(
    policyCreateDto: PoliciesCreateDto,
  ): Promise<PoliciesResponseDto> {
    const entity: Policy =
      this.mapper.mapPolicyCreateDtoToEntity(policyCreateDto);
    entity.agent = await this.usersService.getActiveEntityById(
      policyCreateDto.agentId,
    );
    entity.holder = await this.usersService.getActiveEntityById(
      policyCreateDto.holderId,
    );

    await this.repository.createPolicy(entity);
    return this.mapper.mapEntityToPolicyResponseDto(entity);
  }

  async getAllActivePolicies(): Promise<PoliciesResponseDto[]> {
    const policies: Policy[] = await this.repository.findAllActivePolicies();

    return this.mapper.mapEntityListToPoliciesResponseDtoList(policies);
  }

  async getActiveEntityById(id: number): Promise<Policy> {
    const policy: Policy | null = await this.repository.findPolicyById(id);

    if (!policy || !policy.active) {
      throw new Error();
    }

    return policy;
  }

  async getActivePolicyById(id: number): Promise<PoliciesResponseDto> {
    const policy: Policy = await this.getActiveEntityById(id);

    return this.mapper.mapEntityToPolicyResponseDto(policy);
  }

  async deleteById(id: number): Promise<void> {
    const policy: Policy | null = await this.repository.findPolicyById(id);

    if (policy) {
      policy.active = false;
      await this.repository.createPolicy(policy);
    }
  }

  async restoreById(id: number): Promise<void> {
    const policy: Policy | null = await this.repository.findPolicyById(id);

    if (policy && !policy.active) {
      policy.active = true;
      await this.repository.createPolicy(policy);
    }
  }

  async setActiveUserToActivePolicy(
    policyId: number,
    holderId: number,
    agentId: number,
  ): Promise<void> {
    const policy: Policy | null = await this.getActiveEntityById(policyId);
    const holder: User | null =
      await this.usersService.getActiveEntityById(holderId);
    const agent: User | null =
      await this.usersService.getActiveEntityById(agentId);

    if (policy && agent && holder) {
      policy.agent = agent;
      policy.holder = holder;
      await this.repository.createPolicy(policy);
    }
  }
}

export default PoliciesService;
