const { HttpServerError, BadRequestError } = require("common");

const { ElasticIndexer } = require("serviceCommon");

const { AiTranslationTask } = require("models");
const { hexaLogger, newUUID } = require("common");

const indexDataToElastic = async (data) => {
  const elasticIndexer = new ElasticIndexer(
    "aiTranslationTask",
    this.session,
    this.requestId,
  );
  await elasticIndexer.indexData(data);
};

const validateData = (data) => {
  const requiredFields = [
    "targetType",
    "targetId",
    "targetLanguage",
    "aiProvider",
    "translationStatus",
  ];

  requiredFields.forEach((field) => {
    if (data[field] === null || data[field] === undefined) {
      throw new BadRequestError(
        `Field "${field}" is required and cannot be null or undefined.`,
      );
    }
  });

  if (!data.id) {
    data.id = newUUID();
  }
};

const createAiTranslationTask = async (data) => {
  try {
    validateData(data);

    const newaiTranslationTask = await AiTranslationTask.create(data);
    const _data = newaiTranslationTask.getData();
    await indexDataToElastic(_data);
    return _data;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenCreatingAiTranslationTask",
      err,
    );
  }
};

module.exports = createAiTranslationTask;
