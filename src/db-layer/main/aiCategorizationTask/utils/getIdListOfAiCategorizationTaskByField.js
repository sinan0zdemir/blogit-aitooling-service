const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { AiCategorizationTask } = require("models");
const { Op } = require("sequelize");

const getIdListOfAiCategorizationTaskByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const aiCategorizationTaskProperties = [
      "id",
      "targetType",
      "targetId",
      "inputText",
      "aiProvider",
      "aiModel",
      "categorizationStatus",
      "aiRawRequest",
      "aiRawResponse",
      "categoryResult",
    ];

    isValidField = aiCategorizationTaskProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof AiCategorizationTask[fieldName];

    if (typeof fieldValue !== expectedType) {
      throw new BadRequestError(
        `Invalid field value type for ${fieldName}. Expected ${expectedType}.`,
      );
    }

    const options = {
      where: isArray
        ? { [fieldName]: { [Op.contains]: [fieldValue] }, isActive: true }
        : { [fieldName]: fieldValue, isActive: true },
      attributes: ["id"],
    };

    let aiCategorizationTaskIdList =
      await AiCategorizationTask.findAll(options);

    if (
      !aiCategorizationTaskIdList ||
      aiCategorizationTaskIdList.length === 0
    ) {
      throw new NotFoundError(
        `AiCategorizationTask with the specified criteria not found`,
      );
    }

    aiCategorizationTaskIdList = aiCategorizationTaskIdList.map(
      (item) => item.id,
    );
    return aiCategorizationTaskIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiCategorizationTaskIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfAiCategorizationTaskByField;
