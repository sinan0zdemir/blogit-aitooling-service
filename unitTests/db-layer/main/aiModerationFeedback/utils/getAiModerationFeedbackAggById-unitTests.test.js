const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getAiModerationFeedbackAggById module", () => {
  let sandbox;
  let getAiModerationFeedbackAggById;
  let AiModerationFeedbackStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test AiModerationFeedback" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationFeedbackStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getAiModerationFeedbackAggById = proxyquire(
      "../../../../../src/db-layer/main/AiModerationFeedback/utils/getAiModerationFeedbackAggById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getAiModerationFeedbackAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getAiModerationFeedbackAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(AiModerationFeedbackStub.findOne);
      sinon.assert.calledOnce(AiModerationFeedbackStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getAiModerationFeedbackAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(AiModerationFeedbackStub.findAll);
      sinon.assert.calledOnce(AiModerationFeedbackStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      AiModerationFeedbackStub.findOne.resolves(null);
      const result = await getAiModerationFeedbackAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      AiModerationFeedbackStub.findAll.resolves([]);
      const result = await getAiModerationFeedbackAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      AiModerationFeedbackStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getAiModerationFeedbackAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      AiModerationFeedbackStub.findOne.resolves({ getData: () => undefined });
      const result = await getAiModerationFeedbackAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      AiModerationFeedbackStub.findOne.rejects(new Error("fail"));
      try {
        await getAiModerationFeedbackAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationFeedbackAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      AiModerationFeedbackStub.findAll.rejects(new Error("all fail"));
      try {
        await getAiModerationFeedbackAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationFeedbackAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      AiModerationFeedbackStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getAiModerationFeedbackAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationFeedbackAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
