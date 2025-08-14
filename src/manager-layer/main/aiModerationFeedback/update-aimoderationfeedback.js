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
const { dbUpdateAimoderationfeedback } = require("dbLayer");

class UpdateAiModerationFeedbackManager extends AiModerationFeedbackManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateAiModerationFeedback",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiModerationFeedback";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.aiModerationFeedbackId = this.aiModerationFeedbackId;
    jsonObj.feedbackText = this.feedbackText;
  }

  readRestParameters(request) {
    this.aiModerationFeedbackId = request.params?.aiModerationFeedbackId;
    this.feedbackText = request.body?.feedbackText;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.aiModerationFeedbackId = request.mcpParams.aiModerationFeedbackId;
    this.feedbackText = request.mcpParams.feedbackText;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getAiModerationFeedbackById } = require("dbLayer");
    this.aiModerationFeedback = await getAiModerationFeedbackById(
      this.aiModerationFeedbackId,
    );
    if (!this.aiModerationFeedback) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.aiModerationFeedbackId == null) {
      throw new BadRequestError("errMsg_aiModerationFeedbackIdisRequired");
    }

    // ID
    if (
      this.aiModerationFeedbackId &&
      !isValidObjectId(this.aiModerationFeedbackId) &&
      !isValidUUID(this.aiModerationFeedbackId)
    ) {
      throw new BadRequestError("errMsg_aiModerationFeedbackIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.aiModerationFeedback?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateAimoderationfeedback function to update the aimoderationfeedback and return the result to the controller
    const aimoderationfeedback = await dbUpdateAimoderationfeedback(this);

    return aimoderationfeedback;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.aiModerationFeedbackId }, { isActive: true }] };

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
      feedbackText: this.feedbackText,
    };

    return dataClause;
  }
}

module.exports = UpdateAiModerationFeedbackManager;
