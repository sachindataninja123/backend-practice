import { getLlmResponse } from "./llm.js";
import { getVectorStore } from "./pinecone.js";

const question = 
    "Who approves work-from-home requests?";

const vectorStore = await getVectorStore();

const result = await vectorStore.similaritySearch(question, 3);

const context = result.map((docs) => docs.pageContent).join("\n");

const prompt = `Answer the question from only this context if the answer is not in this context then just say "I don't Know"

context : ${context}

question : ${question} 
`;

const answer = await getLlmResponse(prompt);

console.log(answer);
