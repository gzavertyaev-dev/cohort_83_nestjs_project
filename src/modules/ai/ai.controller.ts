import { Body, Controller, Post } from '@nestjs/common';

import AIService from './ai.service.js';
import { AIChatRequestDto } from './dto/index.js';

// http://localhost:3000/ai
@Controller('ai')
class AIController {
  constructor(private readonly aiService: AIService) {}

  @Post('chat') // http://localhost:3000/ai/chat
  async askAIRequest(
    @Body() aiChatRequestDto: AIChatRequestDto,
  ): Promise<string> {
    return await this.aiService.getResultFromAI(aiChatRequestDto.message);
  }
}

export default AIController;
