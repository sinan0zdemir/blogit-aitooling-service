const { UpdateAiCategorizationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class UpdateAiCategorizationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("updateAiCategorizationTask", "updateaicategorizationtask", req, res);
    this.dataName = "aiCategorizationTask";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateAiCategorizationTaskManager(this._req, "rest");
  }
}

const updateAiCategorizationTask = async (req, res, next) => {
  const updateAiCategorizationTaskRestController =
    new UpdateAiCategorizationTaskRestController(req, res);
  try {
    await updateAiCategorizationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateAiCategorizationTask;
