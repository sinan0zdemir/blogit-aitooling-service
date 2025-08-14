const { GetAiTranslationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class GetAiTranslationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("getAiTranslationTask", "getaitranslationtask", req, res);
    this.dataName = "aiTranslationTask";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetAiTranslationTaskManager(this._req, "rest");
  }
}

const getAiTranslationTask = async (req, res, next) => {
  const getAiTranslationTaskRestController =
    new GetAiTranslationTaskRestController(req, res);
  try {
    await getAiTranslationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getAiTranslationTask;
