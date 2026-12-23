import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { GoogleGenAI, type GenerateContentResponse } from '@google/genai';

@Injectable()
class GeminiClient {
  private readonly gemeniAI: GoogleGenAI;

  constructor() {
    this.gemeniAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  }

  // Отправляет prompt от юзера на Google Gemini и получает ответ от него
  async generateContent(message: string): Promise<string> {
    try {
      const responseFromAI: GenerateContentResponse =
        await this.gemeniAI.models.generateContent({
          model: process.env.GEMINI_MODEL!,
          contents: message,
        });

      const text: string | undefined = responseFromAI.text;

      if (!text) {
        throw new InternalServerErrorException(
          'Gemini returned an empty response. Please, try again later!',
        );
      }

      return text;
    } catch (error) {
      if (error instanceof InternalServerErrorException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Failed to generate content with Gemini. Please, try again later',
      );
    }
  }
}

export default GeminiClient;
