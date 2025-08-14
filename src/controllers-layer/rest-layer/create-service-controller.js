const AiToolingServiceRestController = require("./AiToolingServiceRestController");

module.exports = (name, routeName, req, res) => {
  const restController = new AiToolingServiceRestController(
    name,
    routeName,
    req,
    res,
  );
  return restController;
};
