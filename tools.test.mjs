import test from "node:test";
import assert from "node:assert/strict";
import { tools, money } from "./tools.mjs";
for (const [id, , , , , fields, run] of tools) {
  test(id, () => {
    const result = run(
      fields.map((f) => f[1]),
      money,
    );
    assert.ok(
      result.includes(
        {
          "token-cost": "$0.0058",
          "agent-prompt": "Role: Support assistant",
          "automation-roi": "400.0%",
          "chatbot-budget": "$39.00",
          "model-cost": "Difference: $0.002",
          "seo-preview": "Title: 30 characters",
          workflow: "4. If verification fails",
          "json-formatter": '"online": false',
        }[id],
      ),
    );
    if (id === "json-formatter") {
      const text =
        '{"a":[{"n":12345678901234567890}],"b":"a:b,\\"[]","b":false}';
      const pretty = run([text]);
      assert.match(pretty, /12345678901234567890/);
      assert.deepEqual(JSON.parse(pretty), JSON.parse(text));
      assert.throws(() => run(["{"]));
    }
    if (id === "automation-roi")
      assert.match(run([4, 40, 0], money), /nonzero/);
  });
}
