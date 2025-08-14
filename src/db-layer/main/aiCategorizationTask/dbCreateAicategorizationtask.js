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

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  AiCategorizationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getAiCategorizationTaskById = require("./utils/getAiCategorizationTaskById");

class DbCreateAicategorizationtaskCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateAicategorizationtask";
    this.objectName = "aiCategorizationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.dbEvent =
      "blogit-aitooling-service-dbevent-aicategorizationtask-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let aiCategorizationTask = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        targetType: this.dataClause.targetType,
        targetId: this.dataClause.targetId,
      };

      aiCategorizationTask =
        aiCategorizationTask ||
        (await AiCategorizationTask.findOne({ where: whereClause }));

      if (aiCategorizationTask) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" + "targetType-targetId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        aiCategorizationTask =
          aiCategorizationTask ||
          (await AiCategorizationTask.findByPk(this.dataClause.id));
        if (aiCategorizationTask) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await aiCategorizationTask.update(this.dataClause);
          updated = true;
        }
      }
    } catch (error) {
      const eDetail = {
        whereClause: this.normalizeSequalizeOps(whereClause),
        dataClause: this.dataClause,
        errorStack: error.stack,
        checkoutResult: this.input.checkoutResult,
      };
      throw new HttpServerError(
        "Error in checking unique index when creating AiCategorizationTask",
        eDetail,
      );
    }

    if (!updated && !exists) {
      aiCategorizationTask = await AiCategorizationTask.create(this.dataClause);
    }

    this.dbData = aiCategorizationTask.getData();
    this.input.aiCategorizationTask = this.dbData;
    await this.create_childs();
  }
}

const dbCreateAicategorizationtask = async (input) => {
  const dbCreateCommand = new DbCreateAicategorizationtaskCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateAicategorizationtask;
