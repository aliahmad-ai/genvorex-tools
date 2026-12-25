// Numeric defaults are examples, not provider prices.
export const money = (n) => {
  if (!Number.isFinite(n) || Math.abs(n) > 1e15)
    throw Error("Use smaller numbers.");
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 6,
  });
};
export const tools = [
  [
    "token-cost",
    "AI token cost",
    "Costs",
    "coins",
    "Estimate the price of one request from input and output tokens.",
    [
      ["Input tokens", 1500],
      ["Output tokens", 350],
      ["Input USD per million", 2],
      ["Output USD per million", 8],
    ],
    ([i, o, a, b], usd) => usd((i * a + o * b) / 1e6) + " per request",
    "Multiply each token count by its rate per million, then divide the sum by one million. Use your provider’s current rates.",
  ],
  [
    "agent-prompt",
    "Agent prompt builder",
    "Writing",
    "spark",
    "Turn a role, a task and a constraint into a reusable prompt.",
    [
      ["Role", "Support assistant"],
      ["Task", "Summarize a ticket for the support team"],
      ["Constraint", "Omit personal details"],
      ["Output format", "Three short bullets"],
    ],
    ([r, t, c, f]) =>
      [
        "Role: " + r,
        "Task: " + t,
        "Constraint: " + c,
        "Format: " + f,
        "If information is missing, ask for clarification.",
      ].join("\n"),
    "This template runs locally. Edit the instructions and copy the result into your preferred editor.",
  ],
  [
    "json-formatter",
    "JSON formatter",
    "Developer",
    "code",
    "Pretty-print JSON and spot syntax errors as you type.",
    [["Paste JSON", '{"project":"Genvorex","tools":8,"online":false}', true]],
    ([s]) => {
      try {
        JSON.parse(s);
      } catch (e) {
        throw Error("Invalid JSON. " + e.message);
      }
      // Format the original tokens to preserve large numbers, escapes and duplicate keys.
      let d = 0,
        out = "",
        prev = "";
      for (const t of s.match(/"(?:[^"\\]|\\.)*"|[^\s"{}[\],:]+|[^\s]/g)) {
        const close = t === "}" || t === "]",
          open = prev === "{" || prev === "[";
        if (close) d--;
        if ((open && !close) || prev === "," || (close && !open))
          out += "\n" + "  ".repeat(d);
        out += t === ":" ? ": " : t;
        if (t === "{" || t === "[")
          if (++d > 100) throw Error("Use fewer than 101 nesting levels.");
        prev = t;
      }
      return out;
    },
    "Use double quotes around keys. Formatting keeps the original values and key order. Limit 20,000 characters.",
  ],
  [
    "automation-roi",
    "Automation ROI",
    "Costs",
    "trend",
    "Estimate monthly savings after software costs.",
    [
      ["Hours saved per month", 20],
      ["Hourly cost (USD)", 25],
      ["Monthly automation cost (USD)", 100],
    ],
    ([h, r, c], usd) =>
      usd(h * r - c) +
      " net per month\n" +
      (c
        ? (((h * r - c) / c) * 100).toFixed(1) + "% monthly ROI"
        : "ROI needs a nonzero monthly cost."),
    "ROI divides net savings by monthly cost. Include recurring maintenance in your cost. One-time setup is excluded.",
  ],
  [
    "seo-preview",
    "SEO snippet preview",
    "Writing",
    "search",
    "Preview a search title and description with character counts.",
    [
      ["Page title", "Free browser tools by Genvorex"],
      [
        "Meta description",
        "Calculate costs, prepare a prompt or format JSON directly in your browser.",
        true,
      ],
    ],
    ([t, d]) =>
      t +
      "\n" +
      d +
      "\n\nTitle: " +
      [...t].length +
      " characters\nDescription: " +
      [...d].length +
      " characters",
    "Search engines may rewrite or truncate snippets. This is a text preview, not a ranking prediction.",
  ],
  [
    "model-cost",
    "Model cost comparison",
    "Costs",
    "compare",
    "Compare two sets of token prices for the same workload.",
    [
      ["Input tokens", 10000],
      ["Output tokens", 3000],
      ["A input USD per million", 2],
      ["A output USD per million", 8],
      ["B input USD per million", 1],
      ["B output USD per million", 12],
    ],
    ([i, o, a, b, c, d], usd) => {
      const x = (i * a + o * b) / 1e6,
        y = (i * c + o * d) / 1e6;
      return (
        "Model A: " +
        usd(x) +
        "\nModel B: " +
        usd(y) +
        "\nDifference: " +
        usd(Math.abs(x - y))
      );
    },
    "Enter both models’ rates per million tokens. The comparison assumes identical token counts and excludes caching discounts.",
  ],
  [
    "workflow",
    "Workflow planner",
    "Developer",
    "flow",
    "Map one trigger, action and fallback into a simple plan.",
    [
      ["Trigger", "A support request arrives"],
      ["Action", "Create a ticket"],
      ["Success check", "Ticket ID exists"],
      ["On failure", "Notify the support lead"],
    ],
    ([t, a, c, f]) =>
      [
        "1. When: " + t,
        "2. Run: " + a,
        "3. Verify: " + c,
        "4. If verification fails: " + f,
      ].join("\n"),
    "This creates a draft checklist. No integrations run and no messages are sent.",
  ],
  [
    "chatbot-budget",
    "Chatbot budget",
    "Costs",
    "chat",
    "Forecast a monthly chat bill from usage and fixed fees.",
    [
      ["Chats per month", 1200],
      ["Average cost per chat (USD)", 0.02],
      ["Monthly platform fee (USD)", 15],
    ],
    ([n, c, f], usd) => usd(n * c + f) + " per month",
    "Multiply monthly conversations by the average cost of a full conversation, then add your fixed platform fee.",
  ],
];
