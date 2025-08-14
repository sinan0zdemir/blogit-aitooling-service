const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetAimoderationfeedbackCommand is exported from main code

describe("DbGetAimoderationfeedbackCommand", () => {
  let DbGetAimoderationfeedbackCommand, dbGetAimoderationfeedback;
  let sandbox, AiModerationFeedbackStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationFeedbackStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.aiModerationFeedbackId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetAimoderationfeedbackCommand, dbGetAimoderationfeedback } =
      proxyquire(
        "../../../../src/db-layer/main/aiModerationFeedback/dbGetAimoderationfeedback",
        {
          models: { AiModerationFeedback: AiModerationFeedbackStub },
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
      const cmd = new DbGetAimoderationfeedbackCommand({});
      expect(cmd.commandName).to.equal("dbGetAimoderationfeedback");
      expect(cmd.objectName).to.equal("aiModerationFeedback");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call AiModerationFeedback.getCqrsJoins if exists", async () => {
      const cmd = new DbGetAimoderationfeedbackCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(AiModerationFeedbackStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete AiModerationFeedbackStub.getCqrsJoins;
      const cmd = new DbGetAimoderationfeedbackCommand({});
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
      const cmd = new DbGetAimoderationfeedbackCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetAimoderationfeedbackCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetAimoderationfeedback", () => {
    it("should execute dbGetAimoderationfeedback and return aiModerationFeedback data", async () => {
      const result = await dbGetAimoderationfeedback({
        aiModerationFeedbackId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
