const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfAiCategorizationTaskByField module", () => {
  let sandbox;
  let getIdListOfAiCategorizationTaskByField;
  let AiCategorizationTaskStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiCategorizationTaskStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      targetType: "example-type",
    };

    getIdListOfAiCategorizationTaskByField = proxyquire(
      "../../../../../src/db-layer/main/AiCategorizationTask/utils/getIdListOfAiCategorizationTaskByField",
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

  describe("getIdListOfAiCategorizationTaskByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      AiCategorizationTaskStub["targetType"] = "string";
      const result = await getIdListOfAiCategorizationTaskByField(
        "targetType",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(AiCategorizationTaskStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      AiCategorizationTaskStub["targetType"] = "string";
      const result = await getIdListOfAiCategorizationTaskByField(
        "targetType",
        "val",
        true,
      );
      const call = AiCategorizationTaskStub.findAll.getCall(0);
      expect(call.args[0].where["targetType"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfAiCategorizationTaskByField(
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
      AiCategorizationTaskStub["targetType"] = 123; // expects number

      try {
        await getIdListOfAiCategorizationTaskByField(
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
      AiCategorizationTaskStub.findAll.resolves([]);
      AiCategorizationTaskStub["targetType"] = "string";

      try {
        await getIdListOfAiCategorizationTaskByField(
          "targetType",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "AiCategorizationTask with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      AiCategorizationTaskStub.findAll.rejects(new Error("query failed"));
      AiCategorizationTaskStub["targetType"] = "string";

      try {
        await getIdListOfAiCategorizationTaskByField(
          "targetType",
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
