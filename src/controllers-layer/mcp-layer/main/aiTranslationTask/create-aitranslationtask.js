const { CreateAiTranslationTaskManager } = require("managers");
const { z } = require("zod");

const AiToolingMcpController = require("../../AiToolingServiceMcpController");

class CreateAiTranslationTaskMcpController extends AiToolingMcpController {
  constructor(params) {
    super("createAiTranslationTask", "createaitranslationtask", params);
    this.dataName = "aiTranslationTask";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateAiTranslationTaskManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        aiTranslationTask: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            targetType: z
              .enum(["article", "comment", "domain"])
              .describe(
                "Content type being translated: 0=article, 1=comment, 2=domain.",
              ),
            targetId: z
              .string()
              .uuid()
              .describe(
                "ID of object being translated: articleId, commentId, domainId.",
              ),
            sourceLanguage: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe(
                "Language code of the original content (ISO 639-1, e.g. en, de, fr).",
              ),
            targetLanguage: z
              .string()
              .max(255)
              .describe(
                "Language code for translation output (ISO 639-1, e.g. en, de, fr).",
              ),
            inputText: z
              .string()
              .optional()
              .nullable()
              .describe("Original text to translate."),
            aiProvider: z
              .enum(["openai", "anthropic", "google", "manual", "other"])
              .describe(
                "AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other",
              ),
            aiModel: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Name/id of the model used."),
            translationStatus: z
              .enum([
                "queued",
                "running",
                "translated",
                "reviewed",
                "approved",
                "rejected",
                "error",
              ])
              .describe(
                "Status: 0=queued, 1=running, 2=translated, 3=reviewed, 4=approved, 5=rejected, 6=error",
              ),
            aiRawRequest: z
              .object()
              .optional()
              .nullable()
              .describe("Raw AI API request."),
            aiRawResponse: z
              .object()
              .optional()
              .nullable()
              .describe("Raw AI output."),
            translatedText: z
              .string()
              .optional()
              .nullable()
              .describe("Resulting translated content."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "A request/task to use AI translation/localization for an article, comment, or similar text object. Tracks input, output, language info, AI provider/model, and feedback/status.",
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      accessToken: z
        .string()
        .optional()
        .describe(
          "The access token which is returned from a login request or given by user. This access token will override if there is any bearer or OAuth token in the mcp client. If not given the request will be made with the system (bearer or OAuth) token. For public routes you dont need to deifne any access token.",
        ),
      targetType: z
        .enum([])
        .describe(
          "Content type being translated: 0=article, 1=comment, 2=domain.",
        ),

      targetId: z
        .string()
        .uuid()
        .describe(
          "ID of object being translated: articleId, commentId, domainId.",
        ),

      sourceLanguage: z
        .string()
        .max(255)
        .optional()
        .describe(
          "Language code of the original content (ISO 639-1, e.g. en, de, fr).",
        ),

      targetLanguage: z
        .string()
        .max(255)
        .describe(
          "Language code for translation output (ISO 639-1, e.g. en, de, fr).",
        ),

      inputText: z.string().optional().describe("Original text to translate."),

      aiProvider: z
        .enum([])
        .describe(
          "AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other",
        ),

      aiModel: z
        .string()
        .max(255)
        .optional()
        .describe("Name/id of the model used."),

      translationStatus: z
        .enum([])
        .describe(
          "Status: 0=queued, 1=running, 2=translated, 3=reviewed, 4=approved, 5=rejected, 6=error",
        ),

      aiRawRequest: z.object({}).optional().describe("Raw AI API request."),

      aiRawResponse: z.object({}).optional().describe("Raw AI output."),

      translatedText: z
        .string()
        .optional()
        .describe("Resulting translated content."),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createAiTranslationTask",
    description:
      "Create an AI translation task—executed by subsequent workflow logic.",
    parameters: CreateAiTranslationTaskMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createAiTranslationTaskMcpController =
        new CreateAiTranslationTaskMcpController(mcpParams);
      try {
        const result =
          await createAiTranslationTaskMcpController.processRequest();
        //return CreateAiTranslationTaskMcpController.getOutputSchema().parse(result);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result),
            },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error: ${err.message}`,
            },
          ],
        };
      }
    },
  };
};
