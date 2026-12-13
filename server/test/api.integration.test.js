const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { randomUUID } = require("node:crypto");
const mongoose = require("mongoose");

const uri = process.env.TEST_MONGODB_URI;
test("API registration, ownership, application CRUD and documents", { skip: !uri, timeout: 60000 }, async (t) => {
  const dbName = "hyrevibe_test_" + randomUUID().replaceAll("-", "");
  const connection = await mongoose.createConnection(uri, { dbName }).asPromise();
  t.after(async () => { await connection.dropDatabase(); await connection.close(); });
  const server = spawn(process.execPath, ["server.js"], {
    cwd: require("node:path").join(__dirname, ".."),
    env: { ...process.env, MONGODB_URI: uri.replace(/\/$/, "") + "/" + dbName, JWT_SECRET: randomUUID(), PORT: "5099" },
    stdio: "ignore"
  });
  t.after(() => server.kill());
  const base = "http://localhost:5099";
  async function request(path, method = "GET", body, token) {
    const response = await fetch(base + path, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {})
    });
    return { status: response.status, data: await response.json() };
  }
  for (let i = 0; i < 50; i++) {
    try { if ((await request("/")).status === 200) break; } catch {}
    if (i === 49) assert.fail("API did not become ready");
    await new Promise(r => setTimeout(r, 200));
  }
  async function register(label) {
    const account = { firstName: label, lastName: "Test", email: label.toLowerCase() + "@example.invalid", password: "Demo-test-" + randomUUID() };
    assert.equal((await request("/api/auth/register", "POST", account)).status, 201);
    const login = await request("/api/auth/login", "POST", account);
    assert.equal(login.status, 200);
    return login.data.token;
  }
  const first = await register("Jordan");
  const other = await register("Casey");
  assert.equal((await request("/api/applications")).status, 401);
  assert.equal((await request("/api/auth/me", "GET", null, first)).status, 200);
  const created = await request("/api/applications", "POST", { company: "Example Studio", position: "Developer", status: "Applied" }, first);
  assert.equal(created.status, 201);
  const id = created.data.application._id;
  assert.equal((await request("/api/applications/" + id, "GET", null, other)).status, 404);
  assert.equal((await request("/api/applications/" + id, "PUT", {status:"Offer"}, other)).status, 404);
  assert.equal((await request("/api/applications/" + id, "DELETE", null, other)).status, 404);
  assert.equal((await request("/api/applications/" + id, "PUT", {status:"Interview"}, first)).data.application.status, "Interview");
  assert.equal((await request("/api/applications", "GET", null, first)).data.applications.length, 1);
  const resume = await request("/api/resumes", "POST", {title:"Developer resume",targetRole:"Developer"}, first);
  assert.equal(resume.status, 201);
  assert.equal((await request("/api/resumes/" + resume.data.resume._id, "GET", null, other)).status, 404);
  const letter = await request("/api/cover-letters", "POST", {company:"Example Studio",position:"Developer",jobDescription:"Build React and SQL applications.",applicationId:id}, first);
  assert.equal(letter.status, 201);
  assert.ok(letter.data.coverLetter.content);
  assert.equal((await request("/api/applications/" + id, "DELETE", null, first)).status, 200);
});
