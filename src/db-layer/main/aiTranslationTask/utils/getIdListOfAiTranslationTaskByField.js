const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { AiTranslationTask } = require("models");
const { Op } = require("sequelize");

const getIdListOfAiTranslationTaskByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const aiTranslationTaskProperties = [
      "id",
      "targetType",
      "targetId",
      "sourceLanguage",
      "targetLanguage",
      "inputText",
      "aiProvider",
      "aiModel",
      "translationStatus",
      "aiRawRequest",
      "aiRawResponse",
      "translatedText",
    ];

    isValidField = aiTranslationTaskProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof AiTranslationTask[fieldName];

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

    let aiTranslationTaskIdList = await AiTranslationTask.findAll(options);

    if (!aiTranslationTaskIdList || aiTranslationTaskIdList.length === 0) {
      throw new NotFoundError(
        `AiTranslationTask with the specified criteria not found`,
      );
    }

    aiTranslationTaskIdList = aiTranslationTaskIdList.map((item) => item.id);
    return aiTranslationTaskIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiTranslationTaskIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfAiTranslationTaskByField;
