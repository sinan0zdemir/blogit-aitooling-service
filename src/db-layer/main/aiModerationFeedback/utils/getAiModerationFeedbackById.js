const { HttpServerError } = require("common");

let { AiModerationFeedback } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getAiModerationFeedbackById = async (aiModerationFeedbackId) => {
  try {
    const aiModerationFeedback = Array.isArray(aiModerationFeedbackId)
      ? await AiModerationFeedback.findAll({
          where: {
            id: { [Op.in]: aiModerationFeedbackId },
            isActive: true,
          },
        })
      : await AiModerationFeedback.findOne({
          where: {
            id: aiModerationFeedbackId,
            isActive: true,
          },
        });

    if (!aiModerationFeedback) {
      return null;
    }
    return Array.isArray(aiModerationFeedbackId)
      ? aiModerationFeedback.map((item) => item.getData())
      : aiModerationFeedback.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationFeedbackById",
      err,
    );
  }
};

module.exports = getAiModerationFeedbackById;
