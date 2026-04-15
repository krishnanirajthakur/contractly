🏗 Google Cloud Architecture
1. AI & Machine Learning:

Gemini 1.5 Pro (Vertex AI): Used for Legal Intelligence. It performs sentiment analysis on contractor communications and extracts key milestone dates from unstructured PDF contracts.

Cloud Vision AI (Optional): Used to analyze site photos to verify the "40% Milestone" has been physically reached.

2. Infrastructure:

Google Cloud Run: Hosts our Node.js/Python backend. We chose this for its "Scale to Zero" capability and seamless integration with Vite builds.

Artifact Registry: To manage our Docker containers for deployment.

Cloud Secret Manager: To securely store our Google AI API keys.