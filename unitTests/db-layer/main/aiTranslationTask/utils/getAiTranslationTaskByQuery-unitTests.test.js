const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getAiTranslationTaskByQuery module", () => {
  let sandbox;
  let getAiTranslationTaskByQuery;
  let AiTranslationTaskStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test AiTranslationTask",
    getData: () => ({ id: fakeId, name: "Test AiTranslationTask" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiTranslationTaskStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getAiTranslationTaskByQuery = proxyquire(
      "../../../../../src/db-layer/main/AiTranslationTask/utils/getAiTranslationTaskByQuery",
      {
        models: { AiTranslationTask: AiTranslationTaskStub },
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
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getAiTranslationTaskByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getAiTranslationTaskByQuery({ id: fakeId });

      expect(result).to.deep.equal({
        id: fakeId,
        name: "Test AiTranslationTask",
      });
      sinon.assert.calledOnce(AiTranslationTaskStub.findOne);
      sinon.assert.calledWith(AiTranslationTaskStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      AiTranslationTaskStub.findOne.resolves(null);

      const result = await getAiTranslationTaskByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(AiTranslationTaskStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getAiTranslationTaskByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getAiTranslationTaskByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      AiTranslationTaskStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getAiTranslationTaskByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiTranslationTaskByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      AiTranslationTaskStub.findOne.resolves({ getData: () => undefined });

      const result = await getAiTranslationTaskByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
