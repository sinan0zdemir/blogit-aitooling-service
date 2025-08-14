const { HttpServerError, BadRequestError } = require("common");

const { AiTranslationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getAiTranslationTaskListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const aiTranslationTask = await AiTranslationTask.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!aiTranslationTask || aiTranslationTask.length === 0) return [];

    //      if (!aiTranslationTask || aiTranslationTask.length === 0) {
    //      throw new NotFoundError(
    //      `AiTranslationTask with the specified criteria not found`
    //  );
    //}

    return aiTranslationTask.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiTranslationTaskListByQuery",
      err,
    );
  }
};

module.exports = getAiTranslationTaskListByQuery;
