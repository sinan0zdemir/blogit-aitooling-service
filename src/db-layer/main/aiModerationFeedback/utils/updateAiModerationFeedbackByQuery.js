const { HttpServerError, BadRequestError } = require("common");

const { AiModerationFeedback } = require("models");
const { Op } = require("sequelize");

const updateAiModerationFeedbackByQuery = async (dataClause, query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }
    let rowsCount = null;
    let rows = null;

    const options = { where: { query, isActive: true }, returning: true };

    [rowsCount, rows] = await AiModerationFeedback.update(dataClause, options);

    if (!rowsCount) return [];
    return rows.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingAiModerationFeedbackByQuery",
      err,
    );
  }
};

module.exports = updateAiModerationFeedbackByQuery;
