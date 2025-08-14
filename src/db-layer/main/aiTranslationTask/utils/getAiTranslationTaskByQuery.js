const { HttpServerError, BadRequestError } = require("common");

const { AiTranslationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getAiTranslationTaskByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const aiTranslationTask = await AiTranslationTask.findOne({
      where: { ...query, isActive: true },
    });

    if (!aiTranslationTask) return null;
    return aiTranslationTask.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiTranslationTaskByQuery",
      err,
    );
  }
};

module.exports = getAiTranslationTaskByQuery;
