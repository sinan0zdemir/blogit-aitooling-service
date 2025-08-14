const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
} = require("models");
const { Op } = require("sequelize");

const getAiTranslationTaskAggById = async (aiTranslationTaskId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const aiTranslationTask = Array.isArray(aiTranslationTaskId)
      ? await AiTranslationTask.findAll({
          where: {
            id: { [Op.in]: aiTranslationTaskId },
            isActive: true,
          },
          include: includes,
        })
      : await AiTranslationTask.findOne({
          where: {
            id: aiTranslationTaskId,
            isActive: true,
          },
          include: includes,
        });

    if (!aiTranslationTask) {
      return null;
    }

    const aiTranslationTaskData =
      Array.isArray(aiTranslationTaskId) && aiTranslationTaskId.length > 0
        ? aiTranslationTask.map((item) => item.getData())
        : aiTranslationTask.getData();
    await AiTranslationTask.getCqrsJoins(aiTranslationTaskData);
    return aiTranslationTaskData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiTranslationTaskAggById",
      err,
    );
  }
};

module.exports = getAiTranslationTaskAggById;
