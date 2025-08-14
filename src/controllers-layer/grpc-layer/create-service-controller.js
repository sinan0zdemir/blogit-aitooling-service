const AiToolingServiceGrpcController = require("./AiToolingServiceGrpcController");

module.exports = (name, routeName, call, callback) => {
  const grpcController = new AiToolingServiceGrpcController(
    name,
    routeName,
    call,
    callback,
  );
  return grpcController;
};
