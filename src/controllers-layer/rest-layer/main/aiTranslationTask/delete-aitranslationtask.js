const { DeleteAiTranslationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class DeleteAiTranslationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("deleteAiTranslationTask", "deleteaitranslationtask", req, res);
    this.dataName = "aiTranslationTask";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteAiTranslationTaskManager(this._req, "rest");
  }
}

const deleteAiTranslationTask = async (req, res, next) => {
  const deleteAiTranslationTaskRestController =
    new DeleteAiTranslationTaskRestController(req, res);
  try {
    await deleteAiTranslationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteAiTranslationTask;
