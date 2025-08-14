const { ListAiCategorizationTasksManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class ListAiCategorizationTasksRestController extends AiToolingRestController {
  constructor(req, res) {
    super("listAiCategorizationTasks", "listaicategorizationtasks", req, res);
    this.dataName = "aiCategorizationTasks";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListAiCategorizationTasksManager(this._req, "rest");
  }
}

const listAiCategorizationTasks = async (req, res, next) => {
  const listAiCategorizationTasksRestController =
    new ListAiCategorizationTasksRestController(req, res);
  try {
    await listAiCategorizationTasksRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listAiCategorizationTasks;
