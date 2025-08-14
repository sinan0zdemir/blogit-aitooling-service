const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
} = require("models");
const { Op } = require("sequelize");

const getAiModerationFeedbackAggById = async (aiModerationFeedbackId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const aiModerationFeedback = Array.isArray(aiModerationFeedbackId)
      ? await AiModerationFeedback.findAll({
          where: {
            id: { [Op.in]: aiModerationFeedbackId },
            isActive: true,
          },
          include: includes,
        })
      : await AiModerationFeedback.findOne({
          where: {
            id: aiModerationFeedbackId,
            isActive: true,
          },
          include: includes,
        });

    if (!aiModerationFeedback) {
      return null;
    }

    const aiModerationFeedbackData =
      Array.isArray(aiModerationFeedbackId) && aiModerationFeedbackId.length > 0
        ? aiModerationFeedback.map((item) => item.getData())
        : aiModerationFeedback.getData();
    await AiModerationFeedback.getCqrsJoins(aiModerationFeedbackData);
    return aiModerationFeedbackData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationFeedbackAggById",
      err,
    );
  }
};

module.exports = getAiModerationFeedbackAggById;
