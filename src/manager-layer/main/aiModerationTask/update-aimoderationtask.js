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
const { dbUpdateAimoderationtask } = require("dbLayer");

class UpdateAiModerationTaskManager extends AiModerationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateAiModerationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiModerationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.aiModerationTaskId = this.aiModerationTaskId;
    jsonObj.moderationStatus = this.moderationStatus;
    jsonObj.aiRawResponse = this.aiRawResponse;
    jsonObj.moderationResult = this.moderationResult;
    jsonObj.flaggedForEscalation = this.flaggedForEscalation;
  }

  readRestParameters(request) {
    this.aiModerationTaskId = request.params?.aiModerationTaskId;
    this.moderationStatus = request.body?.moderationStatus;
    this.aiRawResponse = request.body?.aiRawResponse;
    this.moderationResult = request.body?.moderationResult;
    this.flaggedForEscalation = request.body?.flaggedForEscalation;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.aiModerationTaskId = request.mcpParams.aiModerationTaskId;
    this.moderationStatus = request.mcpParams.moderationStatus;
    this.aiRawResponse = request.mcpParams.aiRawResponse;
    this.moderationResult = request.mcpParams.moderationResult;
    this.flaggedForEscalation = request.mcpParams.flaggedForEscalation;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getAiModerationTaskById } = require("dbLayer");
    this.aiModerationTask = await getAiModerationTaskById(
      this.aiModerationTaskId,
    );
    if (!this.aiModerationTask) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.aiModerationTaskId == null) {
      throw new BadRequestError("errMsg_aiModerationTaskIdisRequired");
    }

    // ID
    if (
      this.aiModerationTaskId &&
      !isValidObjectId(this.aiModerationTaskId) &&
      !isValidUUID(this.aiModerationTaskId)
    ) {
      throw new BadRequestError("errMsg_aiModerationTaskIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.aiModerationTask?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateAimoderationtask function to update the aimoderationtask and return the result to the controller
    const aimoderationtask = await dbUpdateAimoderationtask(this);

    return aimoderationtask;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.aiModerationTaskId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      moderationStatus: this.moderationStatus,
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

module.exports = UpdateAiModerationTaskManager;
