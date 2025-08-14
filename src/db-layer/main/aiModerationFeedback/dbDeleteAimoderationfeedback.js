const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { AiModerationFeedback } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const {
  AiModerationFeedbackQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteAimoderationfeedbackCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, AiModerationFeedback, instanceMode);
    this.commandName = "dbDeleteAimoderationfeedback";
    this.nullResult = false;
    this.objectName = "aiModerationFeedback";
    this.serviceLabel = "blogit-aitooling-service";
    this.dbEvent =
      "blogit-aitooling-service-dbevent-aimoderationfeedback-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator =
      new AiModerationFeedbackQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "aiModerationFeedback",
      this.session,
      this.requestId,
    );
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteAimoderationfeedback = async (input) => {
  input.id = input.aiModerationFeedbackId;
  const dbDeleteCommand = new DbDeleteAimoderationfeedbackCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteAimoderationfeedback;
