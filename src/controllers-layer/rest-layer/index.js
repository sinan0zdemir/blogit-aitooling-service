const mainRouters = require("./main");
const sessionRouter = require("./session-router");
module.exports = {
  ...mainRouters,
  AiToolingServiceRestController: require("./AiToolingServiceRestController"),
  ...sessionRouter,
};
