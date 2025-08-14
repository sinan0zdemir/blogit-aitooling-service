const AiTranslationTaskManager = require("./AiTranslationTaskManager");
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
const { dbGetAitranslationtask } = require("dbLayer");

class GetAiTranslationTaskManager extends AiTranslationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "getAiTranslationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "get",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiTranslationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.aiTranslationTaskId = this.aiTranslationTaskId;
  }

  readRestParameters(request) {
    this.aiTranslationTaskId = request.params?.aiTranslationTaskId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.aiTranslationTaskId = request.mcpParams.aiTranslationTaskId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.aiTranslationTaskId == null) {
      throw new BadRequestError("errMsg_aiTranslationTaskIdisRequired");
    }

    // ID
    if (
      this.aiTranslationTaskId &&
      !isValidObjectId(this.aiTranslationTaskId) &&
      !isValidUUID(this.aiTranslationTaskId)
    ) {
      throw new BadRequestError("errMsg_aiTranslationTaskIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.aiTranslationTask?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbGetAitranslationtask function to get the aitranslationtask and return the result to the controller
    const aitranslationtask = await dbGetAitranslationtask(this);

    return aitranslationtask;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.aiTranslationTaskId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = GetAiTranslationTaskManager;
