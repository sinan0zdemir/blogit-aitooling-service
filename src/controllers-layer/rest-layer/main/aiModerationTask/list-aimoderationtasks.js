const { ListAiModerationTasksManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class ListAiModerationTasksRestController extends AiToolingRestController {
  constructor(req, res) {
    super("listAiModerationTasks", "listaimoderationtasks", req, res);
    this.dataName = "aiModerationTasks";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListAiModerationTasksManager(this._req, "rest");
  }
}

const listAiModerationTasks = async (req, res, next) => {
  const listAiModerationTasksRestController =
    new ListAiModerationTasksRestController(req, res);
  try {
    await listAiModerationTasksRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listAiModerationTasks;
