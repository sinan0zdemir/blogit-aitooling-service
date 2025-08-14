const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetAicategorizationtaskCommand is exported from main code

describe("DbGetAicategorizationtaskCommand", () => {
  let DbGetAicategorizationtaskCommand, dbGetAicategorizationtask;
  let sandbox, AiCategorizationTaskStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiCategorizationTaskStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.aiCategorizationTaskId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetAicategorizationtaskCommand, dbGetAicategorizationtask } =
      proxyquire(
        "../../../../src/db-layer/main/aiCategorizationTask/dbGetAicategorizationtask",
        {
          models: { AiCategorizationTask: AiCategorizationTaskStub },
          dbCommand: {
            DBGetSequelizeCommand: BaseCommandStub,
          },
          common: {
            HttpServerError: class extends Error {
              constructor(msg, details) {
                super(msg);
                this.details = details;
              }
            },
          },
        },
      ));
  });

  afterEach(() => sandbox.restore());

  describe("constructor", () => {
    it("should set command metadata correctly", () => {
      const cmd = new DbGetAicategorizationtaskCommand({});
      expect(cmd.commandName).to.equal("dbGetAicategorizationtask");
      expect(cmd.objectName).to.equal("aiCategorizationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call AiCategorizationTask.getCqrsJoins if exists", async () => {
      const cmd = new DbGetAicategorizationtaskCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(AiCategorizationTaskStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete AiCategorizationTaskStub.getCqrsJoins;
      const cmd = new DbGetAicategorizationtaskCommand({});
      let errorThrown = false;
      try {
        await cmd.getCqrsJoins({});
      } catch (err) {
        errorThrown = true;
      }

      expect(errorThrown).to.be.false;
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbGetAicategorizationtaskCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetAicategorizationtaskCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetAicategorizationtask", () => {
    it("should execute dbGetAicategorizationtask and return aiCategorizationTask data", async () => {
      const result = await dbGetAicategorizationtask({
        aiCategorizationTaskId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
