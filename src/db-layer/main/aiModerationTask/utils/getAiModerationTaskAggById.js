const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
} = require("models");
const { Op } = require("sequelize");

const getAiModerationTaskAggById = async (aiModerationTaskId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const aiModerationTask = Array.isArray(aiModerationTaskId)
      ? await AiModerationTask.findAll({
          where: {
            id: { [Op.in]: aiModerationTaskId },
            isActive: true,
          },
          include: includes,
        })
      : await AiModerationTask.findOne({
          where: {
            id: aiModerationTaskId,
            isActive: true,
          },
          include: includes,
        });

    if (!aiModerationTask) {
      return null;
    }

    const aiModerationTaskData =
      Array.isArray(aiModerationTaskId) && aiModerationTaskId.length > 0
        ? aiModerationTask.map((item) => item.getData())
        : aiModerationTask.getData();
    await AiModerationTask.getCqrsJoins(aiModerationTaskData);
    return aiModerationTaskData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationTaskAggById",
      err,
    );
  }
};

module.exports = getAiModerationTaskAggById;
