const { HttpServerError } = require("common");

const { AiModerationFeedback } = require("models");
const { Op } = require("sequelize");

const updateAiModerationFeedbackByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await AiModerationFeedback.update(dataClause, options);
    const aiModerationFeedbackIdList = rows.map((item) => item.id);
    return aiModerationFeedbackIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingAiModerationFeedbackByIdList",
      err,
    );
  }
};

module.exports = updateAiModerationFeedbackByIdList;
