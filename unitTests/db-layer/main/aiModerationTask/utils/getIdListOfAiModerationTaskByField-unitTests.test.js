const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfAiModerationTaskByField module", () => {
  let sandbox;
  let getIdListOfAiModerationTaskByField;
  let AiModerationTaskStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationTaskStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      targetType: "example-type",
    };

    getIdListOfAiModerationTaskByField = proxyquire(
      "../../../../../src/db-layer/main/AiModerationTask/utils/getIdListOfAiModerationTaskByField",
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

  describe("getIdListOfAiModerationTaskByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      AiModerationTaskStub["targetType"] = "string";
      const result = await getIdListOfAiModerationTaskByField(
        "targetType",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(AiModerationTaskStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      AiModerationTaskStub["targetType"] = "string";
      const result = await getIdListOfAiModerationTaskByField(
        "targetType",
        "val",
        true,
      );
      const call = AiModerationTaskStub.findAll.getCall(0);
      expect(call.args[0].where["targetType"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfAiModerationTaskByField(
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
      AiModerationTaskStub["targetType"] = 123; // expects number

      try {
        await getIdListOfAiModerationTaskByField(
          "targetType",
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
      AiModerationTaskStub.findAll.resolves([]);
      AiModerationTaskStub["targetType"] = "string";

      try {
        await getIdListOfAiModerationTaskByField(
          "targetType",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "AiModerationTask with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      AiModerationTaskStub.findAll.rejects(new Error("query failed"));
      AiModerationTaskStub["targetType"] = "string";

      try {
        await getIdListOfAiModerationTaskByField("targetType", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
