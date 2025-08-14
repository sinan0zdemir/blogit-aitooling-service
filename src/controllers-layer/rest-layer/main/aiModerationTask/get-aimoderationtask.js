const { GetAiModerationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class GetAiModerationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("getAiModerationTask", "getaimoderationtask", req, res);
    this.dataName = "aiModerationTask";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetAiModerationTaskManager(this._req, "rest");
  }
}

const getAiModerationTask = async (req, res, next) => {
  const getAiModerationTaskRestController =
    new GetAiModerationTaskRestController(req, res);
  try {
    await getAiModerationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getAiModerationTask;
