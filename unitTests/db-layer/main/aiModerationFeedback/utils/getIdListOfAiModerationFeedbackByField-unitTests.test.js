const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfAiModerationFeedbackByField module", () => {
  let sandbox;
  let getIdListOfAiModerationFeedbackByField;
  let AiModerationFeedbackStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationFeedbackStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      moderationTaskId: "example-type",
    };

    getIdListOfAiModerationFeedbackByField = proxyquire(
      "../../../../../src/db-layer/main/AiModerationFeedback/utils/getIdListOfAiModerationFeedbackByField",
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
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getIdListOfAiModerationFeedbackByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      AiModerationFeedbackStub["moderationTaskId"] = "string";
      const result = await getIdListOfAiModerationFeedbackByField(
        "moderationTaskId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(AiModerationFeedbackStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      AiModerationFeedbackStub["moderationTaskId"] = "string";
      const result = await getIdListOfAiModerationFeedbackByField(
        "moderationTaskId",
        "val",
        true,
      );
      const call = AiModerationFeedbackStub.findAll.getCall(0);
      expect(call.args[0].where["moderationTaskId"][Op.contains]).to.include(
        "val",
      );
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfAiModerationFeedbackByField(
          "nonexistentField",
          "x",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      AiModerationFeedbackStub["moderationTaskId"] = 123; // expects number

      try {
        await getIdListOfAiModerationFeedbackByField(
          "moderationTaskId",
          "wrong-type",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      AiModerationFeedbackStub.findAll.resolves([]);
      AiModerationFeedbackStub["moderationTaskId"] = "string";

      try {
        await getIdListOfAiModerationFeedbackByField(
          "moderationTaskId",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "AiModerationFeedback with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      AiModerationFeedbackStub.findAll.rejects(new Error("query failed"));
      AiModerationFeedbackStub["moderationTaskId"] = "string";

      try {
        await getIdListOfAiModerationFeedbackByField(
          "moderationTaskId",
          "test",
          false,
        );
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
