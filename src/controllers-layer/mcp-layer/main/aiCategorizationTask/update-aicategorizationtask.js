const { UpdateAiCategorizationTaskManager } = require("managers");
const { z } = require("zod");

const AiToolingMcpController = require("../../AiToolingServiceMcpController");

class UpdateAiCategorizationTaskMcpController extends AiToolingMcpController {
  constructor(params) {
    super("updateAiCategorizationTask", "updateaicategorizationtask", params);
    this.dataName = "aiCategorizationTask";
    this.crudType = "update";
  }

  createApiManager() {
    return new UpdateAiCategorizationTaskManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        aiCategorizationTask: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            targetType: z
              .enum(["article", "domain"])
              .describe(
                "What type of object is being categorized: 0=article, 1=domain",
              ),
            targetId: z
              .string()
              .uuid()
              .describe("ID of object (articleId/domainId) being categorized."),
            inputText: z
              .string()
              .optional()
              .nullable()
              .describe(
                "Snapshot of the text/content used for categorization.",
              ),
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
              .describe("Name/id of the model used (e.g. gpt-4, claude, etc)"),
            categorizationStatus: z
              .enum([
                "queued",
                "running",
                "suggested",
                "reviewed",
                "approved",
                "rejected",
                "error",
              ])
              .describe(
                "Status: 0=queued, 1=running, 2=suggested, 3=reviewed, 4=approved, 5=rejected, 6=error",
              ),
            aiRawRequest: z
              .object()
              .optional()
              .nullable()
              .describe("Raw input/payload sent to AI provider (JSON)."),
            aiRawResponse: z
              .object()
              .optional()
              .nullable()
              .describe("Raw full result from AI provider (JSON)."),
            categoryResult: z
              .object()
              .optional()
              .nullable()
              .describe(
                "Normalized, structured category suggestion output (suggested categories/domains/tags, confidence, rationale, etc).",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "A request/task to auto-classify an article, domain, or similar object for tag/category/domain assignment. Tracks input, AI provider/model, result, and human feedback/status.",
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
      aiCategorizationTaskId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that will be updated",
        ),

      categorizationStatus: z
        .enum([])
        .optional()
        .describe(
          "Status: 0=queued, 1=running, 2=suggested, 3=reviewed, 4=approved, 5=rejected, 6=error",
        ),

      aiRawResponse: z
        .object({})
        .optional()
        .describe("Raw full result from AI provider (JSON)."),

      categoryResult: z
        .object({})
        .optional()
        .describe(
          "Normalized, structured category suggestion output (suggested categories/domains/tags, confidence, rationale, etc).",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "updateAiCategorizationTask",
    description: "Update a categorization task (status, result, etc).",
    parameters: UpdateAiCategorizationTaskMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const updateAiCategorizationTaskMcpController =
        new UpdateAiCategorizationTaskMcpController(mcpParams);
      try {
        const result =
          await updateAiCategorizationTaskMcpController.processRequest();
        //return UpdateAiCategorizationTaskMcpController.getOutputSchema().parse(result);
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
