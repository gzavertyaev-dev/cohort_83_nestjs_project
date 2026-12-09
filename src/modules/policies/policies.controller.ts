import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import PoliciesService from './policies.service.js';
import { PoliciesCreateDto, PoliciesResponseDto } from './dto/index.js';

@Controller('policies')
class PoliciesController {
  constructor(private readonly service: PoliciesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createPoliciesRequest(
    @Body() policiesCreateDto: PoliciesCreateDto,
  ): Promise<PoliciesResponseDto> {
    return await this.service.createPolicy(policiesCreateDto);
  }

  @Get()
  async getAllActivePoliciesRequest(): Promise<PoliciesResponseDto[]> {
    return await this.service.getAllActivePolicies();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getActivePolicyById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PoliciesResponseDto | null> {
    return await this.service.getActivePolicyById(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePolicyByIdReuqest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteById(id);
  }

  @Put(':id/restore')
  @HttpCode(HttpStatus.NO_CONTENT)
  async restorePolicyByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreById(id);
  }

  @Put(':policyId/add-holder/:holderId/add-agent/:agentId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setActiveUserToActivePolicyRequest(
    @Param('policyId', ParseIntPipe) policyId: number,
    @Param('holderId', ParseIntPipe) holderId: number,
    @Param('agentId', ParseIntPipe) agentId: number,
  ): Promise<void> {
    await this.service.setActiveUserToActivePolicy(policyId, holderId, agentId);
  }
}

export default PoliciesController;
