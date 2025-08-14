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
const { dbDeleteAimoderationtask } = require("dbLayer");

class DeleteAiModerationTaskManager extends AiModerationTaskManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deleteAiModerationTask",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "aiModerationTask";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.aiModerationTaskId = this.aiModerationTaskId;
  }

  readRestParameters(request) {
    this.aiModerationTaskId = request.params?.aiModerationTaskId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.aiModerationTaskId = request.mcpParams.aiModerationTaskId;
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
    // make an awaited call to the dbDeleteAimoderationtask function to delete the aimoderationtask and return the result to the controller
    const aimoderationtask = await dbDeleteAimoderationtask(this);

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
}

module.exports = DeleteAiModerationTaskManager;
