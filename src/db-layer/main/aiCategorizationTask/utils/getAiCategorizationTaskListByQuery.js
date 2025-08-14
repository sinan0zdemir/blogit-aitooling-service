const { HttpServerError, BadRequestError } = require("common");

const { AiCategorizationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getAiCategorizationTaskListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const aiCategorizationTask = await AiCategorizationTask.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!aiCategorizationTask || aiCategorizationTask.length === 0) return [];

    //      if (!aiCategorizationTask || aiCategorizationTask.length === 0) {
    //      throw new NotFoundError(
    //      `AiCategorizationTask with the specified criteria not found`
    //  );
    //}

    return aiCategorizationTask.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiCategorizationTaskListByQuery",
      err,
    );
  }
};

module.exports = getAiCategorizationTaskListByQuery;
