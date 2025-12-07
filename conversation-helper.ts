import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Create Anthropic client
const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const model = 'claude-sonnet-4-20250514';

// Define message type
type Message = {
  role: 'user' | 'assistant';
  content: string;
};

// Helper function to add user message
function addUserMessage(messages: Message[], text: string): void {
  const userMessage: Message = { role: 'user', content: text };
  messages.push(userMessage);
}

// Helper function to add assistant message
function addAssistantMessage(messages: Message[], text: string): void {
  const assistantMessage: Message = { role: 'assistant', content: text };
  messages.push(assistantMessage);
}

// Chat function to get response from Claude
async function chat(messages: Message[]): Promise<string> {
  const message = await client.messages.create({
    model: model,
    max_tokens: 1000,
    messages: messages,
  });

  const firstContent = message.content[0];
  if (firstContent.type === 'text') {
    return firstContent.text;
  }
  throw new Error('Unexpected response type');
}

// Main conversation flow
async function runConversation() {
  // Start with an empty message list
  const messages: Message[] = [];

  console.log('Starting conversation...\n');

  // Add the initial user question
  addUserMessage(messages, 'Define quantum computing in one sentence');
  console.log('User: Define quantum computing in one sentence');

  // Get Claude's response
  const answer = await chat(messages);
  console.log(`\nClaude: ${answer}\n`);

  // Add Claude's response to the conversation history
  addAssistantMessage(messages, answer);

  // Add a follow-up question
  addUserMessage(messages, 'Write another sentence');
  console.log('User: Write another sentence');

  // Get the follow-up response with full context
  const finalAnswer = await chat(messages);
  console.log(`\nClaude: ${finalAnswer}\n`);

  console.log('-------------------');
  console.log('Full conversation history:');
  console.log(JSON.stringify(messages, null, 2));
}

// Run the conversation
runConversation().catch(console.error);
