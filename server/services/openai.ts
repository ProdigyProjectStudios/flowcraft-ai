import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
// Prefer Replit-managed OpenAI (no user key required, billed to Replit credits)
const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export interface AIProcessingOptions {
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export class OpenAIService {
  // Text processing
  async processText(
    prompt: string, 
    input: string, 
    options: AIProcessingOptions = {}
  ): Promise<{ output: string; tokensUsed: number }> {
    try {
      const response = await openai.chat.completions.create({
        model: options.model || "gpt-4o",
        messages: [
          { role: "system", content: prompt },
          { role: "user", content: input }
        ],
        max_tokens: options.maxTokens || 1000,
        temperature: options.temperature || 0.7,
      });

      return {
        output: response.choices[0].message.content || "",
        tokensUsed: response.usage?.total_tokens || 0,
      };
    } catch (error) {
      throw new Error(`OpenAI API error: ${error.message}`);
    }
  }

  // Structured JSON processing
  async processStructuredText(
    prompt: string,
    input: string,
    options: AIProcessingOptions = {}
  ): Promise<{ output: any; tokensUsed: number }> {
    try {
      const response = await openai.chat.completions.create({
        model: options.model || "gpt-4o",
        messages: [
          { role: "system", content: `${prompt}\n\nRespond with valid JSON only.` },
          { role: "user", content: input }
        ],
        max_tokens: options.maxTokens || 1000,
        temperature: options.temperature || 0.7,
        response_format: { type: "json_object" },
      });

      const output = JSON.parse(response.choices[0].message.content || "{}");
      
      return {
        output,
        tokensUsed: response.usage?.total_tokens || 0,
      };
    } catch (error) {
      throw new Error(`OpenAI API error: ${error.message}`);
    }
  }

  // Sentiment analysis
  async analyzeSentiment(text: string): Promise<{
    sentiment: string;
    score: number;
    confidence: number;
    tokensUsed: number;
  }> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "Analyze the sentiment of the text. Respond with JSON containing 'sentiment' (positive/negative/neutral), 'score' (-1 to 1), and 'confidence' (0 to 1)."
          },
          { role: "user", content: text }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");

      return {
        sentiment: result.sentiment || "neutral",
        score: result.score || 0,
        confidence: result.confidence || 0,
        tokensUsed: response.usage?.total_tokens || 0,
      };
    } catch (error) {
      throw new Error(`Sentiment analysis failed: ${error.message}`);
    }
  }

  // Text summarization
  async summarizeText(text: string, maxWords: number = 100): Promise<{
    summary: string;
    tokensUsed: number;
  }> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `Summarize the following text in no more than ${maxWords} words while maintaining key points.`
          },
          { role: "user", content: text }
        ],
        max_tokens: Math.min(maxWords * 2, 500),
      });

      return {
        summary: response.choices[0].message.content || "",
        tokensUsed: response.usage?.total_tokens || 0,
      };
    } catch (error) {
      throw new Error(`Text summarization failed: ${error.message}`);
    }
  }

  // Content generation
  async generateContent(
    contentType: string,
    topic: string,
    requirements: string
  ): Promise<{ content: string; tokensUsed: number }> {
    try {
      const prompt = `Generate ${contentType} about ${topic}. Requirements: ${requirements}`;
      
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "user", content: prompt }
        ],
        max_tokens: 1500,
        temperature: 0.8,
      });

      return {
        content: response.choices[0].message.content || "",
        tokensUsed: response.usage?.total_tokens || 0,
      };
    } catch (error) {
      throw new Error(`Content generation failed: ${error.message}`);
    }
  }

  // Calculate credits used based on tokens
  calculateCreditsUsed(tokensUsed: number): number {
    // Approximate: 1 credit per 100 tokens
    return Math.ceil(tokensUsed / 100);
  }
}

export const openaiService = new OpenAIService();
