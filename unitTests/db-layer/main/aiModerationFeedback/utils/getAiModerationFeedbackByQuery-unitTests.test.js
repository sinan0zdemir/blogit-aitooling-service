const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getAiModerationFeedbackByQuery module", () => {
  let sandbox;
  let getAiModerationFeedbackByQuery;
  let AiModerationFeedbackStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test AiModerationFeedback",
    getData: () => ({ id: fakeId, name: "Test AiModerationFeedback" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationFeedbackStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getAiModerationFeedbackByQuery = proxyquire(
      "../../../../../src/db-layer/main/AiModerationFeedback/utils/getAiModerationFeedbackByQuery",
      {
        models: { AiModerationFeedback: AiModerationFeedbackStub },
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

  describe("getAiModerationFeedbackByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getAiModerationFeedbackByQuery({ id: fakeId });

      expect(result).to.deep.equal({
        id: fakeId,
        name: "Test AiModerationFeedback",
      });
      sinon.assert.calledOnce(AiModerationFeedbackStub.findOne);
      sinon.assert.calledWith(AiModerationFeedbackStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      AiModerationFeedbackStub.findOne.resolves(null);

      const result = await getAiModerationFeedbackByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(AiModerationFeedbackStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getAiModerationFeedbackByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getAiModerationFeedbackByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      AiModerationFeedbackStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getAiModerationFeedbackByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationFeedbackByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      AiModerationFeedbackStub.findOne.resolves({ getData: () => undefined });

      const result = await getAiModerationFeedbackByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
