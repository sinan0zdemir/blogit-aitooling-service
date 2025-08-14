const AiModerationFeedbackManager = require("./AiModerationFeedbackManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbCreateAimoderationfeedback } = require("dbLayer");

class CreateAiModerationFeedbackManager extends AiModerationFeedbackManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createAiModerationFeedback",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiModerationFeedback";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.moderationTaskId = this.moderationTaskId;
    jsonObj.userId = this.userId;
    jsonObj.feedbackType = this.feedbackType;
    jsonObj.feedbackText = this.feedbackText;
  }

  readRestParameters(request) {
    this.moderationTaskId = request.body?.moderationTaskId;
    this.userId = request.body?.userId;
    this.feedbackType = request.body?.feedbackType;
    this.feedbackText = request.body?.feedbackText;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.moderationTaskId = request.mcpParams.moderationTaskId;
    this.userId = request.mcpParams.userId;
    this.feedbackType = request.mcpParams.feedbackType;
    this.feedbackText = request.mcpParams.feedbackText;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.moderationTaskId == null) {
      throw new BadRequestError("errMsg_moderationTaskIdisRequired");
    }

    if (this.userId == null) {
      throw new BadRequestError("errMsg_userIdisRequired");
    }

    if (this.feedbackType == null) {
      throw new BadRequestError("errMsg_feedbackTypeisRequired");
    }

    // ID
    if (
      this.moderationTaskId &&
      !isValidObjectId(this.moderationTaskId) &&
      !isValidUUID(this.moderationTaskId)
    ) {
      throw new BadRequestError("errMsg_moderationTaskIdisNotAValidID");
    }

    // ID
    if (
      this.userId &&
      !isValidObjectId(this.userId) &&
      !isValidUUID(this.userId)
    ) {
      throw new BadRequestError("errMsg_userIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.aiModerationFeedback?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateAimoderationfeedback function to create the aimoderationfeedback and return the result to the controller
    const aimoderationfeedback = await dbCreateAimoderationfeedback(this);

    return aimoderationfeedback;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.aiModerationFeedbackId = this.id;
    if (!this.aiModerationFeedbackId)
      this.aiModerationFeedbackId = newUUID(false);

    const dataClause = {
      id: this.aiModerationFeedbackId,
      moderationTaskId: this.moderationTaskId,
      userId: this.userId,
      feedbackType: this.feedbackType,
      feedbackText: this.feedbackText,
    };

    return dataClause;
  }
}

module.exports = CreateAiModerationFeedbackManager;
