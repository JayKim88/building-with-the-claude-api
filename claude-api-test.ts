import Anthropic from "@anthropic-ai/sdk";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// Create Anthropic client
const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Use the correct model ID
const model = "claude-sonnet-4-20250514";

async function testClaudeAPI() {
  try {
    console.log("Making request to Claude API...\n");

    // Make a request
    const message1 = await client.messages.create({
      model: model,
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: "What is quantum computing? Answer in one sentence",
        },
      ],
    });

    const message2 = await client.messages.create({
      model: model,
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: "Write another sentence",
        },
      ],
    });

    console.log("Response from Claude:");
    console.log("-------------------");
    console.log(message2.content[0]);
    console.log("-------------------\n");
    console.log("Full message object:");
    console.log(JSON.stringify(message2, null, 2));
  } catch (error) {
    console.error("Error calling Claude API:", error);
  }
}

// Run the test
testClaudeAPI();
