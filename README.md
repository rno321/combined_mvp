# Autoflows

An integrated development environment for creating and visualizing workflows using AI and code. This application combines an AI-powered diagram assistant with an embedded VS Code editor, allowing seamless transition between visualization and implementation.

## Features

- **AI Diagram Assistant:** Generate and visualize workflows using [Mermaid](https://mermaid-js.github.io/) diagrams
- **Embedded VS Code:** Edit code directly in the browser via code-server integration
- **Datadog Dashboard:** Monitor application performance and metrics
- **Modern UI:** Clean, responsive interface with dark mode support

## Prerequisites

- Node.js 16.8+ and npm/yarn
- [code-server](https://coder.com/docs/code-server/latest/install) for VS Code integration
- [OpenRouter](https://openrouter.ai) API key (for Claude AI integration)

## Setup and Installation

### 1. Application Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/autoflows.git
cd autoflows

# Install dependencies
npm install
# or
yarn install

# Copy example environment file
cp .env.example .env.local

# Configure environment variables in .env.local
# (See "Environment Configuration" section below)
```

### 2. Environment Configuration

Create or modify `.env.local` in the root directory with the following variables:

```
OPENROUTER_API_KEY=your_openrouter_api_key_here
# Add any other required environment variables
```

### 3. OpenRouter API Setup

1. Sign up or log in at [OpenRouter](https://openrouter.ai)
2. Generate an API key from the dashboard
3. Add the API key to your `.env.local` file as shown above

### 4. Code-Server Setup

1. Install code-server on your system by following the [official installation guide](https://coder.com/docs/code-server/latest/install)
2. Start code-server with the following configuration:

```bash
code-server --bind-addr 127.0.0.1:8081 --auth none --disable-telemetry
```

**Important Security Notes:**
- Using `--auth none` disables authentication and is only suitable for local development
- In production, use proper authentication or restrict access through network configuration
- For deployment behind a reverse proxy, adjust settings accordingly

#### Troubleshooting Code-Server Integration

If the VS Code iframe fails to load due to X-Frame-Options restrictions:

1. Add the `--proxy-domain localhost` flag to allow embedding:
   ```bash
   code-server --bind-addr 127.0.0.1:8081 --auth none --disable-telemetry --proxy-domain localhost
   ```

2. If issues persist, you may need to configure a reverse proxy that handles the iframe restrictions properly.

## Running the Application

Start the development server:

```bash
npm run dev
# or
yarn dev
```

Then access the application at [http://localhost:3000](http://localhost:3000)

### Available Pages

- **Main Diagram Editor:** [http://localhost:3000](http://localhost:3000) - Create and edit Mermaid diagrams with AI assistance
- **VS Code Editor:** [http://localhost:3000/code-server](http://localhost:3000/code-server) - Access the embedded VS Code instance
- **Datadog Dashboard:** [http://localhost:3000/dashboard](http://localhost:3000/dashboard) - View monitoring metrics

## Usage Guide

### Diagram Assistant

1. Type a request in the chat interface to generate a diagram (e.g., "Create a flowchart for user authentication")
2. The AI will respond with a Mermaid diagram displayed in the sidebar
3. You can modify the diagram by sending additional requests
4. Use the "Generate" button to export diagrams for external use

### VS Code Integration

1. Click the "Open VS Code" button in the navigation bar to access the embedded editor
2. The editor provides full VS Code functionality within the browser
3. Use the "Back to Chat" button to return to the diagram assistant

## Development

To modify the application:

- Main page UI: Edit `app/page.tsx`
- VS Code integration: See `app/code-server/page.tsx`
- Layout and navigation: Edit `app/layout.tsx`
- Styles: Modify `app/globals.css` (uses Tailwind CSS)

## Deployment

This Next.js application can be deployed on various platforms:

### Vercel (Recommended)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

### Other Platforms

For deployment on other platforms, follow the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

**Note:** When deploying, ensure code-server is also properly configured and accessible to the application.

## License

[MIT](LICENSE)

## Acknowledgements

- [Next.js](https://nextjs.org) - React framework
- [OpenRouter](https://openrouter.ai) - AI API provider for Claude Sonnet 3.7
- [code-server](https://github.com/coder/code-server) - VS Code in the browser
- [Mermaid](https://mermaid-js.github.io/) - Diagramming and visualization
- [Tailwind CSS](https://tailwindcss.com) - Styling framework
