const { HttpServerError } = require("common");

let { AiModerationTask } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getAiModerationTaskById = async (aiModerationTaskId) => {
  try {
    const aiModerationTask = Array.isArray(aiModerationTaskId)
      ? await AiModerationTask.findAll({
          where: {
            id: { [Op.in]: aiModerationTaskId },
            isActive: true,
          },
        })
      : await AiModerationTask.findOne({
          where: {
            id: aiModerationTaskId,
            isActive: true,
          },
        });

    if (!aiModerationTask) {
      return null;
    }
    return Array.isArray(aiModerationTaskId)
      ? aiModerationTask.map((item) => item.getData())
      : aiModerationTask.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationTaskById",
      err,
    );
  }
};

module.exports = getAiModerationTaskById;
