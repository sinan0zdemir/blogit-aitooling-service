const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
} = require("models");
const { Op } = require("sequelize");

const getAiCategorizationTaskAggById = async (aiCategorizationTaskId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const aiCategorizationTask = Array.isArray(aiCategorizationTaskId)
      ? await AiCategorizationTask.findAll({
          where: {
            id: { [Op.in]: aiCategorizationTaskId },
            isActive: true,
          },
          include: includes,
        })
      : await AiCategorizationTask.findOne({
          where: {
            id: aiCategorizationTaskId,
            isActive: true,
          },
          include: includes,
        });

    if (!aiCategorizationTask) {
      return null;
    }

    const aiCategorizationTaskData =
      Array.isArray(aiCategorizationTaskId) && aiCategorizationTaskId.length > 0
        ? aiCategorizationTask.map((item) => item.getData())
        : aiCategorizationTask.getData();
    await AiCategorizationTask.getCqrsJoins(aiCategorizationTaskData);
    return aiCategorizationTaskData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiCategorizationTaskAggById",
      err,
    );
  }
};

module.exports = getAiCategorizationTaskAggById;
