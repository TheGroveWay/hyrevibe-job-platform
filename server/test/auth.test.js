const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateToken");
const { protect } = require("../middleware/authMiddleware");

process.env.JWT_SECRET = "test-only-secret-never-use-in-production";

test("issued token identifies user and expires", () => {
  const payload = jwt.verify(generateToken("test-user"), process.env.JWT_SECRET);
  assert.equal(payload.userId, "test-user");
  assert.ok(payload.exp > payload.iat);
});

for (const authorization of [undefined, "Basic invalid", "Bearer invalid"]) {
  test("rejects unsupported or invalid authorization: " + authorization, async () => {
    let status;
    const res = { status(code) { status = code; return this; }, json() {} };
    await protect({ headers: { authorization } }, res, () => assert.fail("unexpected next"));
    assert.equal(status, 401);
  });
}
