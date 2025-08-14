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
const { dbGetAicategorizationtask } = require("dbLayer");

class GetAiCategorizationTaskManager extends AiCategorizationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "getAiCategorizationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "get",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiCategorizationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.aiCategorizationTaskId = this.aiCategorizationTaskId;
  }

  readRestParameters(request) {
    this.aiCategorizationTaskId = request.params?.aiCategorizationTaskId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.aiCategorizationTaskId = request.mcpParams.aiCategorizationTaskId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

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
    // make an awaited call to the dbGetAicategorizationtask function to get the aicategorizationtask and return the result to the controller
    const aicategorizationtask = await dbGetAicategorizationtask(this);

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
}

module.exports = GetAiCategorizationTaskManager;
