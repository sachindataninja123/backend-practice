import express from "express";
import dotenv from "dotenv";
dotenv.config();
import rl from "readline/promises";
import { ChatGroq } from "@langchain/groq";
import { stdin, stdout } from "process";

const readline = rl.createInterface({
  input: stdin,
  output: stdout,
});

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
});

while (true) {
  const userInput = await readline.question("Enter Your Question : ");

  //   const aiMsg = await llm.invoke(userInput);
  //   console.log(aiMsg);

  const aiMsg = await llm.stream([
    {
      role: "user",
      content: userInput,
    },
  ]);

  for await (let chunk of aiMsg) {
    // console.log(chunk.content);
    process.stdout.write(chunk.content);
  }

  process.stdout.write("\n");
}
