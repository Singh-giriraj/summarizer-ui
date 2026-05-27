# Summarizer UI

A React-based interface designed for automated research paper analysis. This application enables users to upload PDF documents, which are then processed by a Spring Boot backend (by default runs on port 8080, refer summarizer repository for the bakend app). The backend leverages AI models to distill complex academic content into concise, readable summaries, which are rendered back to the user in a clean, accessible format.

## Key Workflow
- **Upload**: Accepts PDF research papers via a secure multipart upload.
- **Processing**: Forwards documents to a Spring Boot service for AI-driven extraction and summarization.
- **Delivery**: Displays high-fidelity, easy-to-read summaries directly in the browser.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```

## Docker image build and run 

Build image:
```bash
docker build -t summarizer-ui .
```

Run container with custom API URL:
```bash
docker run -p 80:80 -e VITE_API_URL=http://localhost:8080/api/summarize summarizer-ui
```

App serves at `http://localhost`. Runtime env vars injected via `env.sh`.
