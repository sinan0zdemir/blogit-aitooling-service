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

const {
  getIdListOfAiModerationFeedbackByField,
  updateAiModerationFeedbackById,
  deleteAiModerationFeedbackById,
} = require("../aiModerationFeedback");

const {
  AiModerationTaskQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteAimoderationtaskCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, AiModerationTask, instanceMode);
    this.commandName = "dbDeleteAimoderationtask";
    this.nullResult = false;
    this.objectName = "aiModerationTask";
    this.serviceLabel = "blogit-aitooling-service";
    this.dbEvent = "blogit-aitooling-service-dbevent-aimoderationtask-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }

  async syncJoins() {
    const promises = [];
    const dataId = this.dbData.id;
    // relationTargetKey should be used instead of id
    try {
      // delete refrring objects

      // update referring objects
      const idList_AiModerationFeedback_moderationTaskId_moderationTask =
        await getIdListOfAiModerationFeedbackByField(
          "moderationTaskId",
          this.dbData.id,
          false,
        );
      for (const itemId of idList_AiModerationFeedback_moderationTaskId_moderationTask) {
        promises.push(
          updateAiModerationFeedbackById(itemId, { moderationTaskId: null }),
        );
      }

      // delete childs

      // update childs

      // delete & update parents ???

      // delete and update referred parents

      const results = await Promise.allSettled(promises);
      for (const result of results) {
        if (result instanceof Error) {
          console.log(
            "Single Error when synching delete of AiModerationTask on joined and parent objects:",
            dataId,
            result,
          );
          hexaLogger.insertError(
            "SyncJoinError",
            { function: "syncJoins", dataId: dataId },
            "->syncJoins",
            result,
          );
        }
      }
    } catch (err) {
      console.log(
        "Total Error when synching delete of AiModerationTask on joined and parent objects:",
        dataId,
        err,
      );
      hexaLogger.insertError(
        "SyncJoinsTotalError",
        { function: "syncJoins", dataId: dataId },
        "->syncJoins",
        err,
      );
    }
  }
}

const dbDeleteAimoderationtask = async (input) => {
  input.id = input.aiModerationTaskId;
  const dbDeleteCommand = new DbDeleteAimoderationtaskCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteAimoderationtask;
