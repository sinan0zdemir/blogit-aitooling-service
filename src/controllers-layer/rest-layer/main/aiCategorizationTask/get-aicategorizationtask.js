const { GetAiCategorizationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class GetAiCategorizationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("getAiCategorizationTask", "getaicategorizationtask", req, res);
    this.dataName = "aiCategorizationTask";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetAiCategorizationTaskManager(this._req, "rest");
  }
}

const getAiCategorizationTask = async (req, res, next) => {
  const getAiCategorizationTaskRestController =
    new GetAiCategorizationTaskRestController(req, res);
  try {
    await getAiCategorizationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getAiCategorizationTask;
