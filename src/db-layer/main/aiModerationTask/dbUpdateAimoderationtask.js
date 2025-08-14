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
  AiModerationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getAiModerationTaskById = require("./utils/getAiModerationTaskById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateAimoderationtaskCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, AiModerationTask, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateAimoderationtask";
    this.nullResult = false;
    this.objectName = "aiModerationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.joinedCriteria = false;
    this.dbEvent = "blogit-aitooling-service-dbevent-aimoderationtask-updated";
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
    this.queryCacheInvalidator = new AiModerationTaskQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "aiModerationTask",
      this.session,
      this.requestId,
    );
    const dbData = await getAiModerationTaskById(this.dbData.id);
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

const dbUpdateAimoderationtask = async (input) => {
  input.id = input.aiModerationTaskId;
  const dbUpdateCommand = new DbUpdateAimoderationtaskCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateAimoderationtask;
