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
const { dbUpdateAitranslationtask } = require("dbLayer");

class UpdateAiTranslationTaskManager extends AiTranslationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateAiTranslationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiTranslationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.aiTranslationTaskId = this.aiTranslationTaskId;
    jsonObj.translationStatus = this.translationStatus;
    jsonObj.aiRawResponse = this.aiRawResponse;
    jsonObj.translatedText = this.translatedText;
  }

  readRestParameters(request) {
    this.aiTranslationTaskId = request.params?.aiTranslationTaskId;
    this.translationStatus = request.body?.translationStatus;
    this.aiRawResponse = request.body?.aiRawResponse;
    this.translatedText = request.body?.translatedText;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.aiTranslationTaskId = request.mcpParams.aiTranslationTaskId;
    this.translationStatus = request.mcpParams.translationStatus;
    this.aiRawResponse = request.mcpParams.aiRawResponse;
    this.translatedText = request.mcpParams.translatedText;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getAiTranslationTaskById } = require("dbLayer");
    this.aiTranslationTask = await getAiTranslationTaskById(
      this.aiTranslationTaskId,
    );
    if (!this.aiTranslationTask) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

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
    // make an awaited call to the dbUpdateAitranslationtask function to update the aitranslationtask and return the result to the controller
    const aitranslationtask = await dbUpdateAitranslationtask(this);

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

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      translationStatus: this.translationStatus,
      aiRawResponse: this.aiRawResponse
        ? typeof this.aiRawResponse == "string"
          ? JSON.parse(this.aiRawResponse)
          : this.aiRawResponse
        : null,
      translatedText: this.translatedText,
    };

    return dataClause;
  }
}

module.exports = UpdateAiTranslationTaskManager;
