const { HttpServerError, BadRequestError } = require("common");

const { AiModerationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getAiModerationTaskByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const aiModerationTask = await AiModerationTask.findOne({
      where: { ...query, isActive: true },
    });

    if (!aiModerationTask) return null;
    return aiModerationTask.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationTaskByQuery",
      err,
    );
  }
};

module.exports = getAiModerationTaskByQuery;
