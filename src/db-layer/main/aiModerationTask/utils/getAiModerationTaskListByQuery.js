const { HttpServerError, BadRequestError } = require("common");

const { AiModerationTask } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getAiModerationTaskListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const aiModerationTask = await AiModerationTask.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!aiModerationTask || aiModerationTask.length === 0) return [];

    //      if (!aiModerationTask || aiModerationTask.length === 0) {
    //      throw new NotFoundError(
    //      `AiModerationTask with the specified criteria not found`
    //  );
    //}

    return aiModerationTask.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationTaskListByQuery",
      err,
    );
  }
};

module.exports = getAiModerationTaskListByQuery;
