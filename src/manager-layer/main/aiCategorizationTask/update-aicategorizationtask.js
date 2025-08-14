const AiCategorizationTaskManager = require("./AiCategorizationTaskManager");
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
const { dbUpdateAicategorizationtask } = require("dbLayer");

class UpdateAiCategorizationTaskManager extends AiCategorizationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateAiCategorizationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiCategorizationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.aiCategorizationTaskId = this.aiCategorizationTaskId;
    jsonObj.categorizationStatus = this.categorizationStatus;
    jsonObj.aiRawResponse = this.aiRawResponse;
    jsonObj.categoryResult = this.categoryResult;
  }

  readRestParameters(request) {
    this.aiCategorizationTaskId = request.params?.aiCategorizationTaskId;
    this.categorizationStatus = request.body?.categorizationStatus;
    this.aiRawResponse = request.body?.aiRawResponse;
    this.categoryResult = request.body?.categoryResult;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.aiCategorizationTaskId = request.mcpParams.aiCategorizationTaskId;
    this.categorizationStatus = request.mcpParams.categorizationStatus;
    this.aiRawResponse = request.mcpParams.aiRawResponse;
    this.categoryResult = request.mcpParams.categoryResult;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getAiCategorizationTaskById } = require("dbLayer");
    this.aiCategorizationTask = await getAiCategorizationTaskById(
      this.aiCategorizationTaskId,
    );
    if (!this.aiCategorizationTask) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.aiCategorizationTaskId == null) {
      throw new BadRequestError("errMsg_aiCategorizationTaskIdisRequired");
    }

    // ID
    if (
      this.aiCategorizationTaskId &&
      !isValidObjectId(this.aiCategorizationTaskId) &&
      !isValidUUID(this.aiCategorizationTaskId)
    ) {
      throw new BadRequestError("errMsg_aiCategorizationTaskIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.aiCategorizationTask?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateAicategorizationtask function to update the aicategorizationtask and return the result to the controller
    const aicategorizationtask = await dbUpdateAicategorizationtask(this);

    return aicategorizationtask;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.aiCategorizationTaskId }, { isActive: true }] };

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
      categorizationStatus: this.categorizationStatus,
      aiRawResponse: this.aiRawResponse
        ? typeof this.aiRawResponse == "string"
          ? JSON.parse(this.aiRawResponse)
          : this.aiRawResponse
        : null,
      categoryResult: this.categoryResult
        ? typeof this.categoryResult == "string"
          ? JSON.parse(this.categoryResult)
          : this.categoryResult
        : null,
    };

    return dataClause;
  }
}

module.exports = UpdateAiCategorizationTaskManager;
