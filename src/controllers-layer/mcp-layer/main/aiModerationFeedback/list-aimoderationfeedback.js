const { ListAiModerationFeedbackManager } = require("managers");
const { z } = require("zod");

const AiToolingMcpController = require("../../AiToolingServiceMcpController");

class ListAiModerationFeedbackMcpController extends AiToolingMcpController {
  constructor(params) {
    super("listAiModerationFeedback", "listaimoderationfeedback", params);
    this.dataName = "aiModerationFeedbacks";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListAiModerationFeedbackManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        aiModerationFeedbacks: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            moderationTaskId: z
              .string()
              .uuid()
              .describe("Linked moderation task id."),
            userId: z
              .string()
              .uuid()
              .describe(
                "ID of user (moderator/admin/member) who provided feedback.",
              ),
            feedbackType: z
              .enum([
                "approve",
                "reject",
                "escalate",
                "comment",
                "override",
                "other",
              ])
              .describe(
                "Kind of feedback: 0=approve, 1=reject, 2=escalate, 3=comment, 4=override, 5=other.",
              ),
            feedbackText: z
              .string()
              .optional()
              .nullable()
              .describe(
                "Any structured comments, rationale, moderation summary, or explanations.",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Manual (human) feedback, override, or escalation metadata appended to a moderation task—tracks action, description, and links to user who provided feedback, content, and moderation task.",
          )
          .array(),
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
    };
  }
}

module.exports = (headers) => {
  return {
    name: "listAiModerationFeedback",
    description:
      "List all feedback actions on moderation tasks by task/user/type.",
    parameters: ListAiModerationFeedbackMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listAiModerationFeedbackMcpController =
        new ListAiModerationFeedbackMcpController(mcpParams);
      try {
        const result =
          await listAiModerationFeedbackMcpController.processRequest();
        //return ListAiModerationFeedbackMcpController.getOutputSchema().parse(result);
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
