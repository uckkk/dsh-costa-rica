import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "哥斯达黎加国家";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 哥斯达黎加（Costa Rica）的首都、人口（万）、货币、电话区号、顶级域与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Costa Rica（哥斯达黎加）", capital: "圣何塞", population_wan: 5180, currency: "CRC", phone_code: "506", tld: ".cr", continent: "北美洲" } }))(args),
  }));
}

export { apply, inject, name };
