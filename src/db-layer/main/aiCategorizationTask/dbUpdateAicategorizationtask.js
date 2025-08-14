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
  AiCategorizationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getAiCategorizationTaskById = require("./utils/getAiCategorizationTaskById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateAicategorizationtaskCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, AiCategorizationTask, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateAicategorizationtask";
    this.nullResult = false;
    this.objectName = "aiCategorizationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.joinedCriteria = false;
    this.dbEvent =
      "blogit-aitooling-service-dbevent-aicategorizationtask-updated";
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
      new AiCategorizationTaskQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "aiCategorizationTask",
      this.session,
      this.requestId,
    );
    const dbData = await getAiCategorizationTaskById(this.dbData.id);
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

const dbUpdateAicategorizationtask = async (input) => {
  input.id = input.aiCategorizationTaskId;
  const dbUpdateCommand = new DbUpdateAicategorizationtaskCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateAicategorizationtask;
