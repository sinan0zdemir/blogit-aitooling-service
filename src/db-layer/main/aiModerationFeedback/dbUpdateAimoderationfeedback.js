const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
} = require("models");
const { Op } = require("sequelize");
const { sequelize } = require("common");

const { DBUpdateSequelizeCommand } = require("dbCommand");

const {
  AiModerationFeedbackQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getAiModerationFeedbackById = require("./utils/getAiModerationFeedbackById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateAimoderationfeedbackCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, AiModerationFeedback, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateAimoderationfeedback";
    this.nullResult = false;
    this.objectName = "aiModerationFeedback";
    this.serviceLabel = "blogit-aitooling-service";
    this.joinedCriteria = false;
    this.dbEvent =
      "blogit-aitooling-service-dbevent-aimoderationfeedback-updated";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async transposeResult() {
    // transpose dbData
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
    const dbData = await getAiModerationFeedbackById(this.dbData.id);
    await elasticIndexer.indexData(dbData);
  }

  // ask about this should i rename the whereClause to dataClause???

  async setCalculatedFieldsAfterInstance(data) {
    const input = this.input;
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }
}

const dbUpdateAimoderationfeedback = async (input) => {
  input.id = input.aiModerationFeedbackId;
  const dbUpdateCommand = new DbUpdateAimoderationfeedbackCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateAimoderationfeedback;
