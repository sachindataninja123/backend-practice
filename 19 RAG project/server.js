import { getLlmResponse } from "./src/llm.js";

const prompt = "Can u tell me how many leaves are taken from a employee in Novabyte's Company";

const res = await getLlmResponse(prompt);

console.log(res);