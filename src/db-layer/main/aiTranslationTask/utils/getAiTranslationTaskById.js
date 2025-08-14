const { HttpServerError } = require("common");

let { AiTranslationTask } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getAiTranslationTaskById = async (aiTranslationTaskId) => {
  try {
    const aiTranslationTask = Array.isArray(aiTranslationTaskId)
      ? await AiTranslationTask.findAll({
          where: {
            id: { [Op.in]: aiTranslationTaskId },
            isActive: true,
          },
        })
      : await AiTranslationTask.findOne({
          where: {
            id: aiTranslationTaskId,
            isActive: true,
          },
        });

    if (!aiTranslationTask) {
      return null;
    }
    return Array.isArray(aiTranslationTaskId)
      ? aiTranslationTask.map((item) => item.getData())
      : aiTranslationTask.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiTranslationTaskById",
      err,
    );
  }
};

module.exports = getAiTranslationTaskById;
