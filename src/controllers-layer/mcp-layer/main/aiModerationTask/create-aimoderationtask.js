const { CreateAiModerationTaskManager } = require("managers");
const { z } = require("zod");

const AiToolingMcpController = require("../../AiToolingServiceMcpController");

class CreateAiModerationTaskMcpController extends AiToolingMcpController {
  constructor(params) {
    super("createAiModerationTask", "createaimoderationtask", params);
    this.dataName = "aiModerationTask";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateAiModerationTaskManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        aiModerationTask: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            targetType: z
              .enum(["article", "comment", "domain"])
              .describe(
                "What type of content is being moderated: 0=article, 1=comment, 2=domain",
              ),
            targetId: z
              .string()
              .uuid()
              .describe(
                "ID of the content to moderate: articleId/commentId/domainId, as per targetType.",
              ),
            moderationType: z
              .enum([
                "general",
                "toxicity",
                "spam",
                "policy",
                "copyright",
                "custom",
              ])
              .describe(
                "Type of moderation check: 0=general, 1=toxicity, 2=spam, 3=policy, 4=copyright, 5=custom. Config-driven.",
              ),
            moderationStatus: z
              .enum([
                "queued",
                "running",
                "flagged",
                "reviewed",
                "approved",
                "rejected",
                "escalated",
                "error",
              ])
              .describe(
                "Status: 0=queued, 1=running, 2=flagged, 3=reviewed, 4=approved, 5=rejected, 6=escalated, 7=error",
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
              .describe(
                "Name/id of the model used (e.g. gpt-4, claude, palm2, etc)",
              ),
            inputText: z
              .string()
              .optional()
              .nullable()
              .describe(
                "Snapshot of text/content that was moderated/reviewed.",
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
            moderationResult: z
              .object()
              .optional()
              .nullable()
              .describe(
                "Normalized, structured moderation output (violation: bool, violatedPolicies, scores, suggested actions, etc) as defined by internal schema.",
              ),
            flaggedForEscalation: z
              .boolean()
              .optional()
              .nullable()
              .describe(
                "Whether this task was flagged for escalation to human moderator or admin.",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "A moderation request (automated or manual) for an article, comment, domain description, etc. Tracks input, moderation type/check, AI provider/model, status/lifecycle, result, and escalation/human feedback status.",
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
          "What type of content is being moderated: 0=article, 1=comment, 2=domain",
        ),

      targetId: z
        .string()
        .uuid()
        .describe(
          "ID of the content to moderate: articleId/commentId/domainId, as per targetType.",
        ),

      moderationType: z
        .enum([])
        .describe(
          "Type of moderation check: 0=general, 1=toxicity, 2=spam, 3=policy, 4=copyright, 5=custom. Config-driven.",
        ),

      moderationStatus: z
        .enum([])
        .describe(
          "Status: 0=queued, 1=running, 2=flagged, 3=reviewed, 4=approved, 5=rejected, 6=escalated, 7=error",
        ),

      aiProvider: z
        .enum([])
        .describe(
          "AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other",
        ),

      aiModel: z
        .string()
        .max(255)
        .optional()
        .describe("Name/id of the model used (e.g. gpt-4, claude, palm2, etc)"),

      inputText: z
        .string()
        .optional()
        .describe("Snapshot of text/content that was moderated/reviewed."),

      aiRawRequest: z
        .object({})
        .optional()
        .describe("Raw input/payload sent to AI provider (JSON)."),

      aiRawResponse: z
        .object({})
        .optional()
        .describe("Raw full result from AI provider (JSON)."),

      moderationResult: z
        .object({})
        .optional()
        .describe(
          "Normalized, structured moderation output (violation: bool, violatedPolicies, scores, suggested actions, etc) as defined by internal schema.",
        ),

      flaggedForEscalation: z
        .boolean()
        .optional()
        .describe(
          "Whether this task was flagged for escalation to human moderator or admin.",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createAiModerationTask",
    description:
      "Create a moderation task—AI moderation will be triggered by subsequent handler logic as needed.",
    parameters: CreateAiModerationTaskMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createAiModerationTaskMcpController =
        new CreateAiModerationTaskMcpController(mcpParams);
      try {
        const result =
          await createAiModerationTaskMcpController.processRequest();
        //return CreateAiModerationTaskMcpController.getOutputSchema().parse(result);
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
