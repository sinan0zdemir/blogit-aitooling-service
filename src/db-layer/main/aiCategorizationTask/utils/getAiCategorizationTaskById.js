const { HttpServerError } = require("common");

let { AiCategorizationTask } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getAiCategorizationTaskById = async (aiCategorizationTaskId) => {
  try {
    const aiCategorizationTask = Array.isArray(aiCategorizationTaskId)
      ? await AiCategorizationTask.findAll({
          where: {
            id: { [Op.in]: aiCategorizationTaskId },
            isActive: true,
          },
        })
      : await AiCategorizationTask.findOne({
          where: {
            id: aiCategorizationTaskId,
            isActive: true,
          },
        });

    if (!aiCategorizationTask) {
      return null;
    }
    return Array.isArray(aiCategorizationTaskId)
      ? aiCategorizationTask.map((item) => item.getData())
      : aiCategorizationTask.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiCategorizationTaskById",
      err,
    );
  }
};

module.exports = getAiCategorizationTaskById;
