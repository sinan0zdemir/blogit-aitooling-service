const { CreateAiCategorizationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class CreateAiCategorizationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("createAiCategorizationTask", "createaicategorizationtask", req, res);
    this.dataName = "aiCategorizationTask";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateAiCategorizationTaskManager(this._req, "rest");
  }
}

const createAiCategorizationTask = async (req, res, next) => {
  const createAiCategorizationTaskRestController =
    new CreateAiCategorizationTaskRestController(req, res);
  try {
    await createAiCategorizationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createAiCategorizationTask;
