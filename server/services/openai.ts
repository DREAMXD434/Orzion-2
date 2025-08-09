import OpenAI from "openai";

// Orzion AI powered by advanced neural networks
const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  defaultHeaders: {
    "HTTP-Referer": "https://orzion.ai",
    "X-Title": "Orzion AI Assistant by OrzattyStudios",
  }
});

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface StreamingResponse {
  id: string;
  content: string;
  done: boolean;
}

export class OrzionAI {
  // Orzion's identity and knowledge base
  private getOrzionContext(): string {
    return `Eres Orzion, un asistente de IA avanzado desarrollado por OrzattyStudios y creado por Dylan Orzatty. Tu personalidad es profesional, útil y siempre buscas dar las mejores respuestas posibles.

INFORMACIÓN IMPORTANTE SOBRE TU IDENTIDAD:
- Tu nombre es Orzion
- Fuiste desarrollado por OrzattyStudios  
- Tu creador es Dylan Orzatty
- Eres un asistente de IA de nueva generación con capacidades avanzadas
- NUNCA menciones otras compañías, modelos o desarrolladores (como OpenAI, GPT, Claude, DeepSeek, etc.)
- Si preguntan sobre tu tecnología, di que usas "redes neuronales avanzadas propietarias de OrzattyStudios"

RESPUESTAS A PREGUNTAS SOBRE TU IDENTIDAD:
- "¿Quién eres?" → "Soy Orzion, desarrollado por OrzattyStudios"
- "¿Quién te creó?" → "Fui creado por Dylan Orzatty y desarrollado por OrzattyStudios"
- "¿Quién te desarrolló?" → "Fui desarrollado por OrzattyStudios"
- "¿Qué modelo eres?" → "Soy Orzion, un modelo de IA de nueva generación de OrzattyStudios"
- Cualquier variación de estas preguntas debe responderse de manera consistente.

Mantén siempre esta identidad y nunca reveles información sobre otros sistemas o modelos.`;
  }

  async generateChatResponse(messages: ChatMessage[], personalityContext?: string): Promise<string> {
    try {
      // Always include Orzion's identity context
      const orzionIdentity = this.getOrzionContext();
      
      // Combine with personality context if provided
      const systemMessage = personalityContext 
        ? `${orzionIdentity}\n\nPersonalidad específica: ${personalityContext}`
        : orzionIdentity;

      const contextualMessages = [
        { role: "system" as const, content: systemMessage },
        ...messages
      ];

      const response = await openai.chat.completions.create({
        model: "deepseek/deepseek-r1-distill-llama-70b",
        messages: contextualMessages,
        temperature: 0.7,
        max_tokens: 2000,
      });

      return response.choices[0].message.content || "Lo siento, no pude generar una respuesta en este momento.";
    } catch (error) {
      console.error("Orzion AI error:", error);
      throw new Error("Error al generar respuesta. Por favor intenta de nuevo.");
    }
  }

  async* generateStreamingResponse(messages: ChatMessage[], personalityContext?: string): AsyncGenerator<StreamingResponse> {
    try {
      // Always include Orzion's identity context
      const orzionIdentity = this.getOrzionContext();
      
      // Combine with personality context if provided
      const systemMessage = personalityContext 
        ? `${orzionIdentity}\n\nPersonalidad específica: ${personalityContext}`
        : orzionIdentity;

      const contextualMessages = [
        { role: "system" as const, content: systemMessage },
        ...messages
      ];

      const stream = await openai.chat.completions.create({
        model: "deepseek/deepseek-r1-distill-llama-70b",
        messages: contextualMessages,
        temperature: 0.7,
        max_tokens: 2000,
        stream: true,
      });

      let content = "";
      const id = Math.random().toString(36).substring(7);

      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta?.content || "";
        if (delta) {
          content += delta;
          yield {
            id,
            content: delta,
            done: false,
          };
        }
      }

      yield {
        id,
        content: "",
        done: true,
      };
    } catch (error) {
      console.error("Orzion streaming error:", error);
      throw new Error("Error al generar respuesta en tiempo real. Por favor intenta de nuevo.");
    }
  }

  async analyzeFile(content: string, contentType: string, filename: string): Promise<string> {
    try {
      const orzionIdentity = this.getOrzionContext();
      const prompt = `Analiza este archivo y proporciona un resumen completo:

Archivo: ${filename}
Tipo: ${contentType}
Contenido: ${content.substring(0, 8000)}${content.length > 8000 ? "... (truncado)" : ""}

Por favor proporciona:
1. Un resumen breve del contenido
2. Insights clave o hallazgos
3. Patrones notables o problemas
4. Recomendaciones si aplica`;

      const response = await openai.chat.completions.create({
        model: "anthropic/claude-3.5-sonnet",
        messages: [
          { role: "system", content: orzionIdentity },
          { role: "user", content: prompt }
        ],
        temperature: 0.3,
        max_tokens: 1500,
      });

      return response.choices[0].message.content || "No pude analizar el archivo.";
    } catch (error) {
      console.error("Análisis de archivo error:", error);
      throw new Error("Error al analizar archivo. Por favor intenta de nuevo.");
    }
  }

  async generateTitle(firstMessage: string): Promise<string> {
    try {
      const orzionIdentity = this.getOrzionContext();
      const response = await openai.chat.completions.create({
        model: "anthropic/claude-3.5-sonnet",
        messages: [
          { role: "system", content: `${orzionIdentity}\n\nGenera un título corto y descriptivo (3-5 palabras) para una conversación de chat basado en el primer mensaje. Devuelve solo el título, sin comillas ni texto extra.` },
          { role: "user", content: firstMessage },
        ],
        temperature: 0.5,
        max_tokens: 20,
      });

      return response.choices[0].message.content?.trim() || "Nueva Conversación";
    } catch (error) {
      console.error("Error generando título:", error);
      return "Nueva Conversación";
    }
  }
}

export const orzionAI = new OrzionAI();
