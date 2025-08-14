const { UpdateAiTranslationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class UpdateAiTranslationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("updateAiTranslationTask", "updateaitranslationtask", req, res);
    this.dataName = "aiTranslationTask";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateAiTranslationTaskManager(this._req, "rest");
  }
}

const updateAiTranslationTask = async (req, res, next) => {
  const updateAiTranslationTaskRestController =
    new UpdateAiTranslationTaskRestController(req, res);
  try {
    await updateAiTranslationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateAiTranslationTask;
