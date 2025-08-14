const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createAiTranslationTask module", () => {
  let sandbox;
  let createAiTranslationTask;
  let AiTranslationTaskStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    targetType: "targetType_val",
    targetId: "targetId_val",
    targetLanguage: "targetLanguage_val",
    aiProvider: "aiProvider_val",
    translationStatus: "translationStatus_val",
  };
  const mockCreatedAiTranslationTask = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiTranslationTaskStub = {
      create: sandbox.stub().resolves(mockCreatedAiTranslationTask),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createAiTranslationTask = proxyquire(
      "../../../../../src/db-layer/main/AiTranslationTask/utils/createAiTranslationTask",
      {
        models: { AiTranslationTask: AiTranslationTaskStub },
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

  describe("createAiTranslationTask", () => {
    it("should create AiTranslationTask and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createAiTranslationTask(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(AiTranslationTaskStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if AiTranslationTask.create fails", async () => {
      AiTranslationTaskStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createAiTranslationTask(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingAiTranslationTask",
        );
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createAiTranslationTask(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createAiTranslationTask(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        AiTranslationTaskStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createAiTranslationTask(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createAiTranslationTask(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        AiTranslationTaskStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["targetType"];
      try {
        await createAiTranslationTask(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include(
          'Field "targetType" is required',
        );
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with aiTranslationTask data", async () => {
      const input = getValidInput();
      await createAiTranslationTask(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createAiTranslationTask(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingAiTranslationTask",
        );
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
