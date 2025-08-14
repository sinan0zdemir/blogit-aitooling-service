const { CreateAiTranslationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class CreateAiTranslationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("createAiTranslationTask", "createaitranslationtask", req, res);
    this.dataName = "aiTranslationTask";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateAiTranslationTaskManager(this._req, "rest");
  }
}

const createAiTranslationTask = async (req, res, next) => {
  const createAiTranslationTaskRestController =
    new CreateAiTranslationTaskRestController(req, res);
  try {
    await createAiTranslationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createAiTranslationTask;
