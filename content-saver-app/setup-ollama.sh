#!/bin/bash

echo "Waiting for Ollama to be ready..."
sleep 5

echo "Pulling llama3.2 model (3B - lightweight and fast)..."
docker exec content-saver-ollama ollama pull llama3.2

echo "Model ready! You can also try these alternatives:"
echo "  - mistral (7B - more accurate)"
echo "  - phi3 (3.8B - fast and efficient)"
echo "  - llama3.1 (8B - very capable)"
echo ""
echo "To pull a different model, run:"
echo "  docker exec content-saver-ollama ollama pull MODEL_NAME"