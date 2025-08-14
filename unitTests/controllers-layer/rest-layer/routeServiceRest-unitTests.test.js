const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//For these tests to work we need to export GetAiModerationTaskRestController also from file getaimoderationtask.js
describe("GetAiModerationTaskRestController", () => {
  let GetAiModerationTaskRestController, getAiModerationTask;
  let GetAiModerationTaskManagerStub, processRequestStub;
  let req, res, next;

  beforeEach(() => {
    req = { requestId: "req-456" };
    res = {
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };
    next = sinon.stub();

    // Stub for GetAiModerationTaskManager constructor
    GetAiModerationTaskManagerStub = sinon.stub();

    // Stub for processRequest inherited from RestController
    processRequestStub = sinon.stub();

    // Proxyquire module under test with mocks
    ({ GetAiModerationTaskRestController, getAiModerationTask } = proxyquire(
      "../../../src/controllers-layer/rest-layer/main/aiModerationTask/get-aimoderationtask.js",
      {
        serviceCommon: {
          HexaLogTypes: {},
          hexaLogger: { insertInfo: sinon.stub(), insertError: sinon.stub() },
        },
        managers: {
          GetAiModerationTaskManager: GetAiModerationTaskManagerStub,
        },
        "../../AiToolingServiceRestController": class {
          constructor(name, routeName, _req, _res, _next) {
            this.name = name;
            this.routeName = routeName;
            this._req = _req;
            this._res = _res;
            this._next = _next;
            this.processRequest = processRequestStub;
          }
        },
      },
    ));
  });

  afterEach(() => {
    sinon.restore();
  });

  describe("GetAiModerationTaskRestController class", () => {
    it("should extend RestController with correct values", () => {
      const controller = new GetAiModerationTaskRestController(req, res, next);

      expect(controller.name).to.equal("getAiModerationTask");
      expect(controller.routeName).to.equal("getaimoderationtask");
      expect(controller.dataName).to.equal("aiModerationTask");
      expect(controller.crudType).to.equal("get");
      expect(controller.status).to.equal(200);
      expect(controller.httpMethod).to.equal("GET");
    });

    it("should create GetAiModerationTaskManager in createApiManager()", () => {
      const controller = new GetAiModerationTaskRestController(req, res, next);
      controller._req = req;

      controller.createApiManager();

      expect(GetAiModerationTaskManagerStub.calledOnceWithExactly(req, "rest"))
        .to.be.true;
    });
  });

  describe("getAiModerationTask function", () => {
    it("should create instance and call processRequest", async () => {
      await getAiModerationTask(req, res, next);

      expect(processRequestStub.calledOnce).to.be.true;
    });
  });
});
