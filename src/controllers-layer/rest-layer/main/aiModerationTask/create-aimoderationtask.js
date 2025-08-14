const { CreateAiModerationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class CreateAiModerationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("createAiModerationTask", "createaimoderationtask", req, res);
    this.dataName = "aiModerationTask";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateAiModerationTaskManager(this._req, "rest");
  }
}

const createAiModerationTask = async (req, res, next) => {
  const createAiModerationTaskRestController =
    new CreateAiModerationTaskRestController(req, res);
  try {
    await createAiModerationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createAiModerationTask;
