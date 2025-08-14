const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { AiCategorizationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const {
  AiCategorizationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteAicategorizationtaskCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, AiCategorizationTask, instanceMode);
    this.commandName = "dbDeleteAicategorizationtask";
    this.nullResult = false;
    this.objectName = "aiCategorizationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.dbEvent =
      "blogit-aitooling-service-dbevent-aicategorizationtask-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteAicategorizationtask = async (input) => {
  input.id = input.aiCategorizationTaskId;
  const dbDeleteCommand = new DbDeleteAicategorizationtaskCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteAicategorizationtask;
