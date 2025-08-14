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
const { dbCreateAitranslationtask } = require("dbLayer");

class CreateAiTranslationTaskManager extends AiTranslationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createAiTranslationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiTranslationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.targetType = this.targetType;
    jsonObj.targetId = this.targetId;
    jsonObj.sourceLanguage = this.sourceLanguage;
    jsonObj.targetLanguage = this.targetLanguage;
    jsonObj.inputText = this.inputText;
    jsonObj.aiProvider = this.aiProvider;
    jsonObj.aiModel = this.aiModel;
    jsonObj.translationStatus = this.translationStatus;
    jsonObj.aiRawRequest = this.aiRawRequest;
    jsonObj.aiRawResponse = this.aiRawResponse;
    jsonObj.translatedText = this.translatedText;
  }

  readRestParameters(request) {
    this.targetType = request.body?.targetType;
    this.targetId = request.body?.targetId;
    this.sourceLanguage = request.body?.sourceLanguage;
    this.targetLanguage = request.body?.targetLanguage;
    this.inputText = request.body?.inputText;
    this.aiProvider = request.body?.aiProvider;
    this.aiModel = request.body?.aiModel;
    this.translationStatus = request.body?.translationStatus;
    this.aiRawRequest = request.body?.aiRawRequest;
    this.aiRawResponse = request.body?.aiRawResponse;
    this.translatedText = request.body?.translatedText;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.targetType = request.mcpParams.targetType;
    this.targetId = request.mcpParams.targetId;
    this.sourceLanguage = request.mcpParams.sourceLanguage;
    this.targetLanguage = request.mcpParams.targetLanguage;
    this.inputText = request.mcpParams.inputText;
    this.aiProvider = request.mcpParams.aiProvider;
    this.aiModel = request.mcpParams.aiModel;
    this.translationStatus = request.mcpParams.translationStatus;
    this.aiRawRequest = request.mcpParams.aiRawRequest;
    this.aiRawResponse = request.mcpParams.aiRawResponse;
    this.translatedText = request.mcpParams.translatedText;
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

    if (this.targetLanguage == null) {
      throw new BadRequestError("errMsg_targetLanguageisRequired");
    }

    if (this.aiProvider == null) {
      throw new BadRequestError("errMsg_aiProviderisRequired");
    }

    if (this.translationStatus == null) {
      throw new BadRequestError("errMsg_translationStatusisRequired");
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

    this.isOwner = this.aiTranslationTask?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateAitranslationtask function to create the aitranslationtask and return the result to the controller
    const aitranslationtask = await dbCreateAitranslationtask(this);

    return aitranslationtask;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.aiTranslationTaskId = this.id;
    if (!this.aiTranslationTaskId) this.aiTranslationTaskId = newUUID(false);

    const dataClause = {
      id: this.aiTranslationTaskId,
      targetType: this.targetType,
      targetId: this.targetId,
      sourceLanguage: this.sourceLanguage,
      targetLanguage: this.targetLanguage,
      inputText: this.inputText,
      aiProvider: this.aiProvider,
      aiModel: this.aiModel,
      translationStatus: this.translationStatus,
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
      translatedText: this.translatedText,
    };

    return dataClause;
  }
}

module.exports = CreateAiTranslationTaskManager;
