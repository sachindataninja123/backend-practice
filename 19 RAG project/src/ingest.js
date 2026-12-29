import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings, pineconeIndex, namespace } from "./pinecone.js";

// 1.Load PDF

const loader = new PDFLoader("data/company_policy.pdf");
const docs = await loader.load();

// console.log(docs);

// 2.Chunks them

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500,
  chunkOverlap: 100,
});

const chunks = await splitter.splitDocuments(docs);
// console.log("chunks created : ", chunks);

// 3.Embeddings + // 4.Store in Vector DB

console.log("REACH HERE");

await PineconeStore.fromDocuments(chunks, embeddings, {
  pineconeIndex,
  namespace,
});

console.log("ALL DATA STORED IN VECTOR DB");
