const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { AiTranslationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const {
  AiTranslationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteAitranslationtaskCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, AiTranslationTask, instanceMode);
    this.commandName = "dbDeleteAitranslationtask";
    this.nullResult = false;
    this.objectName = "aiTranslationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.dbEvent = "blogit-aitooling-service-dbevent-aitranslationtask-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteAitranslationtask = async (input) => {
  input.id = input.aiTranslationTaskId;
  const dbDeleteCommand = new DbDeleteAitranslationtaskCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteAitranslationtask;
