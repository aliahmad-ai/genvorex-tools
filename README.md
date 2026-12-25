# Genvorex Tools

[Open the toolbox](https://www.genvorex.com/tools) · [Genvorex AI](https://www.genvorex.com/)

Eight small browser tools for common decisions and edits. No package install, tracking scripts, remote models or API keys. Values are processed in the page. The Copy button writes only the result to your clipboard.

| Tool                                                            | What it does                                             |
| --------------------------------------------------------------- | -------------------------------------------------------- |
| [Token cost](https://www.genvorex.com/tools/token-cost)         | Estimate one request at your own rates.                  |
| [Model cost](https://www.genvorex.com/tools/model-cost)         | Compare two prices for the same input and output counts. |
| [Chatbot budget](https://www.genvorex.com/tools/chatbot-budget) | Estimate monthly spending.                               |
| [Automation ROI](https://www.genvorex.com/tools/automation-roi) | Check monthly savings and return.                        |
| [Agent prompt](https://www.genvorex.com/tools/agent-prompt)     | Fill a four-part prompt template.                        |
| [Workflow](https://www.genvorex.com/tools/workflow)             | Prepare a trigger, action, check and fallback.           |
| [SEO preview](https://www.genvorex.com/tools/seo-preview)       | Preview text and count characters.                       |
| [JSON formatter](https://www.genvorex.com/tools/json-formatter) | Indent valid JSON without rewriting number literals.     |

## Run offline

With Node.js 20 or newer, run `node build.mjs` and open `dist/index.html` in your browser. Run `node --test tools.test.mjs` to check the calculations.

For Genvorex hosting, `node build.mjs --web` uses clean URLs under /tools. Map /tools to index.html and each /tools/slug to its corresponding HTML file. If hosting elsewhere, change the canonical base in build.mjs.

Prices and workloads are editable examples. Calculations use floating-point arithmetic and round currency to at most six decimals. The snippet preview does not query search engines.

## Contributing

Edit tools.mjs, add a test, and rebuild. Keep each calculation self-contained so that only that calculator is shipped on its page. Use plain text for results and keep the offline build functional.

MIT licensed.
