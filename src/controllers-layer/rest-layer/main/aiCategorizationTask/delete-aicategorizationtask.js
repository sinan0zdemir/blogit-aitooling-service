const { DeleteAiCategorizationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class DeleteAiCategorizationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("deleteAiCategorizationTask", "deleteaicategorizationtask", req, res);
    this.dataName = "aiCategorizationTask";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteAiCategorizationTaskManager(this._req, "rest");
  }
}

const deleteAiCategorizationTask = async (req, res, next) => {
  const deleteAiCategorizationTaskRestController =
    new DeleteAiCategorizationTaskRestController(req, res);
  try {
    await deleteAiCategorizationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteAiCategorizationTask;
