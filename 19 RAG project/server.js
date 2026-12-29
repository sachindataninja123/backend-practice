import { getLlmResponse } from "./src/llm.js";

const prompt = "What is gen AI";

const res = await getLlmResponse(prompt);

console.log(res);