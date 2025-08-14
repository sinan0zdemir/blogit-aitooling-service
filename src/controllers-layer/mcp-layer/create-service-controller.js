const AiToolingServiceMcpController = require("./AiToolingServiceMcpController");

module.exports = (name, routeName, params) => {
  const mcpController = new AiToolingServiceMcpController(
    name,
    routeName,
    params,
  );
  return mcpController;
};
