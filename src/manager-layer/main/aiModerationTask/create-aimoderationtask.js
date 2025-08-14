const AiModerationTaskManager = require("./AiModerationTaskManager");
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
const { dbCreateAimoderationtask } = require("dbLayer");

class CreateAiModerationTaskManager extends AiModerationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createAiModerationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiModerationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.targetType = this.targetType;
    jsonObj.targetId = this.targetId;
    jsonObj.moderationType = this.moderationType;
    jsonObj.moderationStatus = this.moderationStatus;
    jsonObj.aiProvider = this.aiProvider;
    jsonObj.aiModel = this.aiModel;
    jsonObj.inputText = this.inputText;
    jsonObj.aiRawRequest = this.aiRawRequest;
    jsonObj.aiRawResponse = this.aiRawResponse;
    jsonObj.moderationResult = this.moderationResult;
    jsonObj.flaggedForEscalation = this.flaggedForEscalation;
  }

  readRestParameters(request) {
    this.targetType = request.body?.targetType;
    this.targetId = request.body?.targetId;
    this.moderationType = request.body?.moderationType;
    this.moderationStatus = request.body?.moderationStatus;
    this.aiProvider = request.body?.aiProvider;
    this.aiModel = request.body?.aiModel;
    this.inputText = request.body?.inputText;
    this.aiRawRequest = request.body?.aiRawRequest;
    this.aiRawResponse = request.body?.aiRawResponse;
    this.moderationResult = request.body?.moderationResult;
    this.flaggedForEscalation = request.body?.flaggedForEscalation;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.targetType = request.mcpParams.targetType;
    this.targetId = request.mcpParams.targetId;
    this.moderationType = request.mcpParams.moderationType;
    this.moderationStatus = request.mcpParams.moderationStatus;
    this.aiProvider = request.mcpParams.aiProvider;
    this.aiModel = request.mcpParams.aiModel;
    this.inputText = request.mcpParams.inputText;
    this.aiRawRequest = request.mcpParams.aiRawRequest;
    this.aiRawResponse = request.mcpParams.aiRawResponse;
    this.moderationResult = request.mcpParams.moderationResult;
    this.flaggedForEscalation = request.mcpParams.flaggedForEscalation;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.targetType == null) {
      throw new BadRequestError("errMsg_targetTypeisRequired");
    }

    if (this.targetId == null) {
      throw new BadRequestError("errMsg_targetIdisRequired");
    }

    if (this.moderationType == null) {
      throw new BadRequestError("errMsg_moderationTypeisRequired");
    }

    if (this.moderationStatus == null) {
      throw new BadRequestError("errMsg_moderationStatusisRequired");
    }

    if (this.aiProvider == null) {
      throw new BadRequestError("errMsg_aiProviderisRequired");
    }

    // ID
    if (
      this.targetId &&
      !isValidObjectId(this.targetId) &&
      !isValidUUID(this.targetId)
    ) {
      throw new BadRequestError("errMsg_targetIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.aiModerationTask?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateAimoderationtask function to create the aimoderationtask and return the result to the controller
    const aimoderationtask = await dbCreateAimoderationtask(this);

    return aimoderationtask;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.aiModerationTaskId = this.id;
    if (!this.aiModerationTaskId) this.aiModerationTaskId = newUUID(false);

    const dataClause = {
      id: this.aiModerationTaskId,
      targetType: this.targetType,
      targetId: this.targetId,
      moderationType: this.moderationType,
      moderationStatus: this.moderationStatus,
      aiProvider: this.aiProvider,
      aiModel: this.aiModel,
      inputText: this.inputText,
      aiRawRequest: this.aiRawRequest
        ? typeof this.aiRawRequest == "string"
          ? JSON.parse(this.aiRawRequest)
          : this.aiRawRequest
        : null,
      aiRawResponse: this.aiRawResponse
        ? typeof this.aiRawResponse == "string"
          ? JSON.parse(this.aiRawResponse)
          : this.aiRawResponse
        : null,
      moderationResult: this.moderationResult
        ? typeof this.moderationResult == "string"
          ? JSON.parse(this.moderationResult)
          : this.moderationResult
        : null,
      flaggedForEscalation: this.flaggedForEscalation,
    };

    return dataClause;
  }
}

module.exports = CreateAiModerationTaskManager;
