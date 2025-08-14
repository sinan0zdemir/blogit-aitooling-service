const { HttpServerError } = require("common");

const { AiCategorizationTask } = require("models");
const { Op } = require("sequelize");

const updateAiCategorizationTaskByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await AiCategorizationTask.update(dataClause, options);
    const aiCategorizationTaskIdList = rows.map((item) => item.id);
    return aiCategorizationTaskIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingAiCategorizationTaskByIdList",
      err,
    );
  }
};

module.exports = updateAiCategorizationTaskByIdList;
