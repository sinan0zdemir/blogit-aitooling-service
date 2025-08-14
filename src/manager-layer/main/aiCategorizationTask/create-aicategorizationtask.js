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
const { dbCreateAicategorizationtask } = require("dbLayer");

class CreateAiCategorizationTaskManager extends AiCategorizationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createAiCategorizationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiCategorizationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.targetType = this.targetType;
    jsonObj.targetId = this.targetId;
    jsonObj.inputText = this.inputText;
    jsonObj.aiProvider = this.aiProvider;
    jsonObj.aiModel = this.aiModel;
    jsonObj.categorizationStatus = this.categorizationStatus;
    jsonObj.aiRawRequest = this.aiRawRequest;
    jsonObj.aiRawResponse = this.aiRawResponse;
    jsonObj.categoryResult = this.categoryResult;
  }

  readRestParameters(request) {
    this.targetType = request.body?.targetType;
    this.targetId = request.body?.targetId;
    this.inputText = request.body?.inputText;
    this.aiProvider = request.body?.aiProvider;
    this.aiModel = request.body?.aiModel;
    this.categorizationStatus = request.body?.categorizationStatus;
    this.aiRawRequest = request.body?.aiRawRequest;
    this.aiRawResponse = request.body?.aiRawResponse;
    this.categoryResult = request.body?.categoryResult;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.targetType = request.mcpParams.targetType;
    this.targetId = request.mcpParams.targetId;
    this.inputText = request.mcpParams.inputText;
    this.aiProvider = request.mcpParams.aiProvider;
    this.aiModel = request.mcpParams.aiModel;
    this.categorizationStatus = request.mcpParams.categorizationStatus;
    this.aiRawRequest = request.mcpParams.aiRawRequest;
    this.aiRawResponse = request.mcpParams.aiRawResponse;
    this.categoryResult = request.mcpParams.categoryResult;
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

    if (this.aiProvider == null) {
      throw new BadRequestError("errMsg_aiProviderisRequired");
    }

    if (this.categorizationStatus == null) {
      throw new BadRequestError("errMsg_categorizationStatusisRequired");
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

    this.isOwner = this.aiCategorizationTask?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateAicategorizationtask function to create the aicategorizationtask and return the result to the controller
    const aicategorizationtask = await dbCreateAicategorizationtask(this);

    return aicategorizationtask;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.aiCategorizationTaskId = this.id;
    if (!this.aiCategorizationTaskId)
      this.aiCategorizationTaskId = newUUID(false);

    const dataClause = {
      id: this.aiCategorizationTaskId,
      targetType: this.targetType,
      targetId: this.targetId,
      inputText: this.inputText,
      aiProvider: this.aiProvider,
      aiModel: this.aiModel,
      categorizationStatus: this.categorizationStatus,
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
      categoryResult: this.categoryResult
        ? typeof this.categoryResult == "string"
          ? JSON.parse(this.categoryResult)
          : this.categoryResult
        : null,
    };

    return dataClause;
  }
}

module.exports = CreateAiCategorizationTaskManager;
