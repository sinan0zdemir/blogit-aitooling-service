const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getAiCategorizationTaskAggById module", () => {
  let sandbox;
  let getAiCategorizationTaskAggById;
  let AiCategorizationTaskStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test AiCategorizationTask" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiCategorizationTaskStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getAiCategorizationTaskAggById = proxyquire(
      "../../../../../src/db-layer/main/AiCategorizationTask/utils/getAiCategorizationTaskAggById",
      {
        models: { AiCategorizationTask: AiCategorizationTaskStub },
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

  describe("getAiCategorizationTaskAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getAiCategorizationTaskAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(AiCategorizationTaskStub.findOne);
      sinon.assert.calledOnce(AiCategorizationTaskStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getAiCategorizationTaskAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(AiCategorizationTaskStub.findAll);
      sinon.assert.calledOnce(AiCategorizationTaskStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      AiCategorizationTaskStub.findOne.resolves(null);
      const result = await getAiCategorizationTaskAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      AiCategorizationTaskStub.findAll.resolves([]);
      const result = await getAiCategorizationTaskAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      AiCategorizationTaskStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getAiCategorizationTaskAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      AiCategorizationTaskStub.findOne.resolves({ getData: () => undefined });
      const result = await getAiCategorizationTaskAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      AiCategorizationTaskStub.findOne.rejects(new Error("fail"));
      try {
        await getAiCategorizationTaskAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiCategorizationTaskAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      AiCategorizationTaskStub.findAll.rejects(new Error("all fail"));
      try {
        await getAiCategorizationTaskAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiCategorizationTaskAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      AiCategorizationTaskStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getAiCategorizationTaskAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiCategorizationTaskAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
