const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getAiModerationTaskAggById module", () => {
  let sandbox;
  let getAiModerationTaskAggById;
  let AiModerationTaskStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test AiModerationTask" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationTaskStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getAiModerationTaskAggById = proxyquire(
      "../../../../../src/db-layer/main/AiModerationTask/utils/getAiModerationTaskAggById",
      {
        models: { AiModerationTask: AiModerationTaskStub },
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

  describe("getAiModerationTaskAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getAiModerationTaskAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(AiModerationTaskStub.findOne);
      sinon.assert.calledOnce(AiModerationTaskStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getAiModerationTaskAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(AiModerationTaskStub.findAll);
      sinon.assert.calledOnce(AiModerationTaskStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      AiModerationTaskStub.findOne.resolves(null);
      const result = await getAiModerationTaskAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      AiModerationTaskStub.findAll.resolves([]);
      const result = await getAiModerationTaskAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      AiModerationTaskStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getAiModerationTaskAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      AiModerationTaskStub.findOne.resolves({ getData: () => undefined });
      const result = await getAiModerationTaskAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      AiModerationTaskStub.findOne.rejects(new Error("fail"));
      try {
        await getAiModerationTaskAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationTaskAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      AiModerationTaskStub.findAll.rejects(new Error("all fail"));
      try {
        await getAiModerationTaskAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationTaskAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      AiModerationTaskStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getAiModerationTaskAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationTaskAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
