const { HttpServerError } = require("common");

const { AiTranslationTask } = require("models");
const { Op } = require("sequelize");

const updateAiTranslationTaskByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await AiTranslationTask.update(dataClause, options);
    const aiTranslationTaskIdList = rows.map((item) => item.id);
    return aiTranslationTaskIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingAiTranslationTaskByIdList",
      err,
    );
  }
};

module.exports = updateAiTranslationTaskByIdList;
