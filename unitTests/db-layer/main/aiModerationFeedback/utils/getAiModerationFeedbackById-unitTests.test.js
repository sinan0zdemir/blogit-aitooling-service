const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getAiModerationFeedbackById module", () => {
  let sandbox;
  let getAiModerationFeedbackById;
  let AiModerationFeedbackStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test AiModerationFeedback" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationFeedbackStub = {
      findOne: sandbox.stub().resolves({
        getData: () => fakeData,
      }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
    };

    getAiModerationFeedbackById = proxyquire(
      "../../../../../src/db-layer/main/AiModerationFeedback/utils/getAiModerationFeedbackById",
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

  describe("getAiModerationFeedbackById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getAiModerationFeedbackById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(AiModerationFeedbackStub.findOne);
      sinon.assert.calledWith(
        AiModerationFeedbackStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getAiModerationFeedbackById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(AiModerationFeedbackStub.findAll);
      sinon.assert.calledWithMatch(AiModerationFeedbackStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      AiModerationFeedbackStub.findOne.resolves(null);
      const result = await getAiModerationFeedbackById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      AiModerationFeedbackStub.findAll.resolves([]);
      const result = await getAiModerationFeedbackById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      AiModerationFeedbackStub.findOne.rejects(new Error("DB failure"));
      try {
        await getAiModerationFeedbackById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationFeedbackById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      AiModerationFeedbackStub.findAll.rejects(new Error("array failure"));
      try {
        await getAiModerationFeedbackById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationFeedbackById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      AiModerationFeedbackStub.findOne.resolves({ getData: () => undefined });
      const result = await getAiModerationFeedbackById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      AiModerationFeedbackStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getAiModerationFeedbackById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
