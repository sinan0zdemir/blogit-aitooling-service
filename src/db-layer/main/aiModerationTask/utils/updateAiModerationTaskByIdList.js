const { HttpServerError } = require("common");

const { AiModerationTask } = require("models");
const { Op } = require("sequelize");

const updateAiModerationTaskByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await AiModerationTask.update(dataClause, options);
    const aiModerationTaskIdList = rows.map((item) => item.id);
    return aiModerationTaskIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingAiModerationTaskByIdList",
      err,
    );
  }
};

module.exports = updateAiModerationTaskByIdList;
