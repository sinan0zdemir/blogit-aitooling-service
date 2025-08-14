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

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  AiModerationFeedbackQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getAiModerationFeedbackById = require("./utils/getAiModerationFeedbackById");

class DbCreateAimoderationfeedbackCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateAimoderationfeedback";
    this.objectName = "aiModerationFeedback";
    this.serviceLabel = "blogit-aitooling-service";
    this.dbEvent =
      "blogit-aitooling-service-dbevent-aimoderationfeedback-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let aiModerationFeedback = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        moderationTaskId: this.dataClause.moderationTaskId,
        userId: this.dataClause.userId,
      };

      aiModerationFeedback =
        aiModerationFeedback ||
        (await AiModerationFeedback.findOne({ where: whereClause }));

      if (aiModerationFeedback) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" + "moderationTaskId-userId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        aiModerationFeedback =
          aiModerationFeedback ||
          (await AiModerationFeedback.findByPk(this.dataClause.id));
        if (aiModerationFeedback) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await aiModerationFeedback.update(this.dataClause);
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
        "Error in checking unique index when creating AiModerationFeedback",
        eDetail,
      );
    }

    if (!updated && !exists) {
      aiModerationFeedback = await AiModerationFeedback.create(this.dataClause);
    }

    this.dbData = aiModerationFeedback.getData();
    this.input.aiModerationFeedback = this.dbData;
    await this.create_childs();
  }
}

const dbCreateAimoderationfeedback = async (input) => {
  const dbCreateCommand = new DbCreateAimoderationfeedbackCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateAimoderationfeedback;
