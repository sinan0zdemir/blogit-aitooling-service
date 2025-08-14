const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { AiModerationTask } = require("models");
const { Op } = require("sequelize");

const getIdListOfAiModerationTaskByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const aiModerationTaskProperties = [
      "id",
      "targetType",
      "targetId",
      "moderationType",
      "moderationStatus",
      "aiProvider",
      "aiModel",
      "inputText",
      "aiRawRequest",
      "aiRawResponse",
      "moderationResult",
      "flaggedForEscalation",
    ];

    isValidField = aiModerationTaskProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof AiModerationTask[fieldName];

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

    let aiModerationTaskIdList = await AiModerationTask.findAll(options);

    if (!aiModerationTaskIdList || aiModerationTaskIdList.length === 0) {
      throw new NotFoundError(
        `AiModerationTask with the specified criteria not found`,
      );
    }

    aiModerationTaskIdList = aiModerationTaskIdList.map((item) => item.id);
    return aiModerationTaskIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationTaskIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfAiModerationTaskByField;
