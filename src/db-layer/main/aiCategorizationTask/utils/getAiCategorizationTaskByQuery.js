const { HttpServerError, BadRequestError } = require("common");

const { AiCategorizationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getAiCategorizationTaskByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const aiCategorizationTask = await AiCategorizationTask.findOne({
      where: { ...query, isActive: true },
    });

    if (!aiCategorizationTask) return null;
    return aiCategorizationTask.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiCategorizationTaskByQuery",
      err,
    );
  }
};

module.exports = getAiCategorizationTaskByQuery;
