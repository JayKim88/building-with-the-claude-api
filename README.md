# Building with the Claude API

This project contains TypeScript examples for learning to work with the Anthropic Claude API.

## Course

This repository is based on the Anthropic course: [Claude with the Anthropic API](https://anthropic.skilljar.com/claude-with-the-anthropic-api)

## Prerequisites

- Node.js (v18 or higher)
- npm
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

## Setup

1. **Clone or download this repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up your API key:**

   Create a `.env` file in the project root:
   ```bash
   ANTHROPIC_API_KEY=your-api-key-here
   ```

   **Important:** Never commit your `.env` file to version control. It's already included in `.gitignore`.

## Project Structure

```
├── claude-api-test.ts        # Simple API test - single request
├── conversation-helper.ts    # Conversation management example
├── package.json              # Project dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── .env                      # Your API key (not committed to git)
└── .gitignore               # Prevents committing sensitive files
```

## Examples

### 1. Simple API Test

**File:** `claude-api-test.ts`

A basic example that sends a single request to Claude and displays the response.

**Run it:**
```bash
npm run dev
```

**What it does:**
- Loads your API key from `.env`
- Creates an Anthropic client
- Sends a question about quantum computing
- Displays the response

### 2. Conversation Helper

**File:** `conversation-helper.ts`

Demonstrates how to maintain a multi-turn conversation with Claude using helper functions.

**Run it:**
```bash
npm run conversation
```

**What it does:**
- Uses helper functions to manage conversation state
- Sends an initial question
- Asks a follow-up question with full context
- Displays the entire conversation history

**Helper Functions:**
- `addUserMessage(messages, text)` - Add a user message to the conversation
- `addAssistantMessage(messages, text)` - Add Claude's response to the conversation
- `chat(messages)` - Send messages to Claude and get a response

## Usage

### Basic API Call

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const message = await client.messages.create({
  model: 'claude-sonnet-4-20250514',
  max_tokens: 1000,
  messages: [
    { role: 'user', content: 'Hello, Claude!' }
  ],
});

console.log(message.content[0].text);
```

### Maintaining Conversations

```typescript
const messages = [];

// First message
addUserMessage(messages, 'What is quantum computing?');
const answer1 = await chat(messages);
addAssistantMessage(messages, answer1);

// Follow-up message (with context)
addUserMessage(messages, 'Can you explain that in simpler terms?');
const answer2 = await chat(messages);
```

## Available Scripts

- `npm run dev` - Run the simple API test
- `npm run conversation` - Run the conversation example
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled code

## Model Information

This project uses **Claude Sonnet 4** (`claude-sonnet-4-20250514`).

For more information about available models, see the [Anthropic documentation](https://docs.anthropic.com/claude/docs/models-overview).

## Resources

- [Anthropic API Documentation](https://docs.anthropic.com/)
- [Claude Console](https://console.anthropic.com/)
- [Skilljar Course: Claude with the Anthropic API](https://anthropic.skilljar.com/claude-with-the-anthropic-api)

## Troubleshooting

**API key not found:**
- Make sure you created a `.env` file in the project root
- Verify your API key is correct
- Ensure the variable name is `ANTHROPIC_API_KEY`

**TypeScript errors:**
- Run `npm install` to ensure all dependencies are installed
- Check that you're using Node.js v18 or higher

**Module not found:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## License

This is a learning project for the Anthropic API course.
