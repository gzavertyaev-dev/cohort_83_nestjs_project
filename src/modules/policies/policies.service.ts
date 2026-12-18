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
import {
  EntityUpdateException,
  EntityNotFoundException,
  PolicyRoleMismatchException,
} from '../../exceptions/index.js';
import { ROLES } from '../users/enum/roles.enum.js';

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
    const agent = await this.usersService.getActiveEntityById(
      policyCreateDto.agentId,
    );
    const holder = await this.usersService.getActiveEntityById(
      policyCreateDto.holderId,
    );

    if (agent.role !== ROLES.AGENT) {
      throw new PolicyRoleMismatchException('Policy', ROLES.AGENT, agent.role);
    }

    if (holder.role !== ROLES.CLIENT) {
      throw new PolicyRoleMismatchException(
        'Policy',
        ROLES.CLIENT,
        holder.role,
      );
    }

    entity.agent = agent;
    entity.holder = holder;

    const isPolicyExists: boolean =
      await this.repository.checkIsPolicyExists(entity);

    if (isPolicyExists) {
      throw new EntityUpdateException(
        `Policy with these parameters is already exists`,
      );
    }

    await this.repository.createPolicy(entity);
    return this.mapper.mapEntityToPolicyResponseDto(entity);
  }

  async getAllActivePolicies(): Promise<PoliciesResponseDto[]> {
    const policies: Policy[] = await this.repository.findAllActivePolicies();

    if (policies.length === 0) {
      throw new EntityNotFoundException('Policy');
    }

    return this.mapper.mapEntityListToPoliciesResponseDtoList(policies);
  }

  async getActiveEntityById(id: number): Promise<Policy> {
    const policy: Policy | null = await this.repository.findPolicyById(id);

    if (!policy || !policy.active) {
      throw new EntityNotFoundException('Policy', id);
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
    } else {
      throw new EntityNotFoundException('Policy', id);
    }
  }

  async restoreById(id: number): Promise<void> {
    const policy: Policy | null = await this.repository.findPolicyById(id);

    if (policy && !policy.active) {
      policy.active = true;
      await this.repository.createPolicy(policy);
    } else {
      throw new EntityNotFoundException('Policy', id);
    }
  }
}

export default PoliciesService;
