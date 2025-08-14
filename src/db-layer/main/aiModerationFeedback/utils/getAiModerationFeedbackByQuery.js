const { HttpServerError, BadRequestError } = require("common");

const { AiModerationFeedback } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getAiModerationFeedbackByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const aiModerationFeedback = await AiModerationFeedback.findOne({
      where: { ...query, isActive: true },
    });

    if (!aiModerationFeedback) return null;
    return aiModerationFeedback.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationFeedbackByQuery",
      err,
    );
  }
};

module.exports = getAiModerationFeedbackByQuery;
