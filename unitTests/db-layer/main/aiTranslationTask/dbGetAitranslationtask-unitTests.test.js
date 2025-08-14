const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetAitranslationtaskCommand is exported from main code

describe("DbGetAitranslationtaskCommand", () => {
  let DbGetAitranslationtaskCommand, dbGetAitranslationtask;
  let sandbox, AiTranslationTaskStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiTranslationTaskStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.aiTranslationTaskId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetAitranslationtaskCommand, dbGetAitranslationtask } = proxyquire(
      "../../../../src/db-layer/main/aiTranslationTask/dbGetAitranslationtask",
      {
        models: { AiTranslationTask: AiTranslationTaskStub },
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
      const cmd = new DbGetAitranslationtaskCommand({});
      expect(cmd.commandName).to.equal("dbGetAitranslationtask");
      expect(cmd.objectName).to.equal("aiTranslationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call AiTranslationTask.getCqrsJoins if exists", async () => {
      const cmd = new DbGetAitranslationtaskCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(AiTranslationTaskStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete AiTranslationTaskStub.getCqrsJoins;
      const cmd = new DbGetAitranslationtaskCommand({});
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
      const cmd = new DbGetAitranslationtaskCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetAitranslationtaskCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetAitranslationtask", () => {
    it("should execute dbGetAitranslationtask and return aiTranslationTask data", async () => {
      const result = await dbGetAitranslationtask({
        aiTranslationTaskId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
