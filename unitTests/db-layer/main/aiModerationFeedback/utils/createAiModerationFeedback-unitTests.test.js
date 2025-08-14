const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createAiModerationFeedback module", () => {
  let sandbox;
  let createAiModerationFeedback;
  let AiModerationFeedbackStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    moderationTaskId: "moderationTaskId_val",
    userId: "userId_val",
    feedbackType: "feedbackType_val",
  };
  const mockCreatedAiModerationFeedback = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationFeedbackStub = {
      create: sandbox.stub().resolves(mockCreatedAiModerationFeedback),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createAiModerationFeedback = proxyquire(
      "../../../../../src/db-layer/main/AiModerationFeedback/utils/createAiModerationFeedback",
      {
        models: { AiModerationFeedback: AiModerationFeedbackStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
          BadRequestError: class BadRequestError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "BadRequestError";
            }
          },
          newUUID: newUUIDStub,
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  const getValidInput = (overrides = {}) => ({
    ...baseValidInput,
    ...overrides,
  });

  describe("createAiModerationFeedback", () => {
    it("should create AiModerationFeedback and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createAiModerationFeedback(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(AiModerationFeedbackStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if AiModerationFeedback.create fails", async () => {
      AiModerationFeedbackStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createAiModerationFeedback(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingAiModerationFeedback",
        );
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createAiModerationFeedback(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createAiModerationFeedback(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        AiModerationFeedbackStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createAiModerationFeedback(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createAiModerationFeedback(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        AiModerationFeedbackStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["moderationTaskId"];
      try {
        await createAiModerationFeedback(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include(
          'Field "moderationTaskId" is required',
        );
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with aiModerationFeedback data", async () => {
      const input = getValidInput();
      await createAiModerationFeedback(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createAiModerationFeedback(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingAiModerationFeedback",
        );
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
