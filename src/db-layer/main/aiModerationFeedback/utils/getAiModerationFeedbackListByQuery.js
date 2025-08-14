const { HttpServerError, BadRequestError } = require("common");

const { AiModerationFeedback } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getAiModerationFeedbackListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const aiModerationFeedback = await AiModerationFeedback.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!aiModerationFeedback || aiModerationFeedback.length === 0) return [];

    //      if (!aiModerationFeedback || aiModerationFeedback.length === 0) {
    //      throw new NotFoundError(
    //      `AiModerationFeedback with the specified criteria not found`
    //  );
    //}

    return aiModerationFeedback.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationFeedbackListByQuery",
      err,
    );
  }
};

module.exports = getAiModerationFeedbackListByQuery;
