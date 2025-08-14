const { HttpServerError, BadRequestError } = require("common");

const { ElasticIndexer } = require("serviceCommon");

const { AiCategorizationTask } = require("models");
const { hexaLogger, newUUID } = require("common");

const indexDataToElastic = async (data) => {
  const elasticIndexer = new ElasticIndexer(
    "aiCategorizationTask",
    this.session,
    this.requestId,
  );
  await elasticIndexer.indexData(data);
};

const validateData = (data) => {
  const requiredFields = [
    "targetType",
    "targetId",
    "aiProvider",
    "categorizationStatus",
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

const createAiCategorizationTask = async (data) => {
  try {
    validateData(data);

    const newaiCategorizationTask = await AiCategorizationTask.create(data);
    const _data = newaiCategorizationTask.getData();
    await indexDataToElastic(_data);
    return _data;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenCreatingAiCategorizationTask",
      err,
    );
  }
};

module.exports = createAiCategorizationTask;
