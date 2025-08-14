const {
  getAiModerationTaskById,
  getIdListOfAiModerationTaskByField,
} = require("dbLayer");
const {
  getAiCategorizationTaskById,
  getIdListOfAiCategorizationTaskByField,
} = require("dbLayer");
const {
  getAiTranslationTaskById,
  getIdListOfAiTranslationTaskByField,
} = require("dbLayer");
const {
  getAiModerationFeedbackById,
  getIdListOfAiModerationFeedbackByField,
} = require("dbLayer");
const path = require("path");
const fs = require("fs");
const { ElasticIndexer } = require("serviceCommon");

const indexAiModerationTaskData = async () => {
  const aiModerationTaskIndexer = new ElasticIndexer("aiModerationTask", {
    isSilent: true,
  });
  console.log("Starting to update indexes for AiModerationTask");

  const idList =
    (await getIdListOfAiModerationTaskByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getAiModerationTaskById(chunk);
    if (dataList.length) {
      await aiModerationTaskIndexer.indexBulkData(dataList);
      await aiModerationTaskIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexAiCategorizationTaskData = async () => {
  const aiCategorizationTaskIndexer = new ElasticIndexer(
    "aiCategorizationTask",
    { isSilent: true },
  );
  console.log("Starting to update indexes for AiCategorizationTask");

  const idList =
    (await getIdListOfAiCategorizationTaskByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getAiCategorizationTaskById(chunk);
    if (dataList.length) {
      await aiCategorizationTaskIndexer.indexBulkData(dataList);
      await aiCategorizationTaskIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexAiTranslationTaskData = async () => {
  const aiTranslationTaskIndexer = new ElasticIndexer("aiTranslationTask", {
    isSilent: true,
  });
  console.log("Starting to update indexes for AiTranslationTask");

  const idList =
    (await getIdListOfAiTranslationTaskByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getAiTranslationTaskById(chunk);
    if (dataList.length) {
      await aiTranslationTaskIndexer.indexBulkData(dataList);
      await aiTranslationTaskIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexAiModerationFeedbackData = async () => {
  const aiModerationFeedbackIndexer = new ElasticIndexer(
    "aiModerationFeedback",
    { isSilent: true },
  );
  console.log("Starting to update indexes for AiModerationFeedback");

  const idList =
    (await getIdListOfAiModerationFeedbackByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getAiModerationFeedbackById(chunk);
    if (dataList.length) {
      await aiModerationFeedbackIndexer.indexBulkData(dataList);
      await aiModerationFeedbackIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const syncElasticIndexData = async () => {
  const startTime = new Date();
  console.log("syncElasticIndexData started", startTime);

  try {
    const dataCount = await indexAiModerationTaskData();
    console.log(
      "AiModerationTask agregated data is indexed, total aiModerationTasks:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing AiModerationTask data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexAiCategorizationTaskData();
    console.log(
      "AiCategorizationTask agregated data is indexed, total aiCategorizationTasks:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing AiCategorizationTask data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexAiTranslationTaskData();
    console.log(
      "AiTranslationTask agregated data is indexed, total aiTranslationTasks:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing AiTranslationTask data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexAiModerationFeedbackData();
    console.log(
      "AiModerationFeedback agregated data is indexed, total aiModerationFeedbacks:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing AiModerationFeedback data",
      err.toString(),
    );
  }

  const elapsedTime = new Date() - startTime;
  console.log("initElasticIndexData ended -> elapsedTime:", elapsedTime);
};

module.exports = syncElasticIndexData;
