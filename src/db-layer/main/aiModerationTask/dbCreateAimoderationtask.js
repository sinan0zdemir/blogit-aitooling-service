const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { AiModerationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  AiModerationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getAiModerationTaskById = require("./utils/getAiModerationTaskById");

class DbCreateAimoderationtaskCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateAimoderationtask";
    this.objectName = "aiModerationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.dbEvent = "blogit-aitooling-service-dbevent-aimoderationtask-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let aiModerationTask = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        targetType: this.dataClause.targetType,
        targetId: this.dataClause.targetId,
      };

      aiModerationTask =
        aiModerationTask ||
        (await AiModerationTask.findOne({ where: whereClause }));

      if (aiModerationTask) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" + "targetType-targetId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        aiModerationTask =
          aiModerationTask ||
          (await AiModerationTask.findByPk(this.dataClause.id));
        if (aiModerationTask) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await aiModerationTask.update(this.dataClause);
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
        "Error in checking unique index when creating AiModerationTask",
        eDetail,
      );
    }

    if (!updated && !exists) {
      aiModerationTask = await AiModerationTask.create(this.dataClause);
    }

    this.dbData = aiModerationTask.getData();
    this.input.aiModerationTask = this.dbData;
    await this.create_childs();
  }
}

const dbCreateAimoderationtask = async (input) => {
  const dbCreateCommand = new DbCreateAimoderationtaskCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateAimoderationtask;
