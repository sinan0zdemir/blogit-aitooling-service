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
  AiTranslationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getAiTranslationTaskById = require("./utils/getAiTranslationTaskById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateAitranslationtaskCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, AiTranslationTask, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateAitranslationtask";
    this.nullResult = false;
    this.objectName = "aiTranslationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.joinedCriteria = false;
    this.dbEvent = "blogit-aitooling-service-dbevent-aitranslationtask-updated";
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
    this.queryCacheInvalidator = new AiTranslationTaskQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "aiTranslationTask",
      this.session,
      this.requestId,
    );
    const dbData = await getAiTranslationTaskById(this.dbData.id);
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

const dbUpdateAitranslationtask = async (input) => {
  input.id = input.aiTranslationTaskId;
  const dbUpdateCommand = new DbUpdateAitranslationtaskCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateAitranslationtask;
