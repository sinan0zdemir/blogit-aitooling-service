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

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  AiTranslationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getAiTranslationTaskById = require("./utils/getAiTranslationTaskById");

class DbCreateAitranslationtaskCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateAitranslationtask";
    this.objectName = "aiTranslationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.dbEvent = "blogit-aitooling-service-dbevent-aitranslationtask-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let aiTranslationTask = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        targetType: this.dataClause.targetType,
        targetId: this.dataClause.targetId,
      };

      aiTranslationTask =
        aiTranslationTask ||
        (await AiTranslationTask.findOne({ where: whereClause }));

      if (aiTranslationTask) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" + "targetType-targetId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        aiTranslationTask =
          aiTranslationTask ||
          (await AiTranslationTask.findByPk(this.dataClause.id));
        if (aiTranslationTask) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await aiTranslationTask.update(this.dataClause);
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
        "Error in checking unique index when creating AiTranslationTask",
        eDetail,
      );
    }

    if (!updated && !exists) {
      aiTranslationTask = await AiTranslationTask.create(this.dataClause);
    }

    this.dbData = aiTranslationTask.getData();
    this.input.aiTranslationTask = this.dbData;
    await this.create_childs();
  }
}

const dbCreateAitranslationtask = async (input) => {
  const dbCreateCommand = new DbCreateAitranslationtaskCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateAitranslationtask;
