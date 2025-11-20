#!/bin/bash
set -e

echo "🚀 Initializing Ollama..."

# Wait for Ollama to be ready
until ollama list 2>/dev/null; do
  echo "⏳ Waiting for Ollama service to be ready..."
  sleep 2
done

echo "✅ Ollama is ready!"

# Check if model exists
MODEL_NAME=${OLLAMA_MODEL:-phi3}
echo "🔍 Checking for model: $MODEL_NAME"

if ollama list | grep -q "$MODEL_NAME"; then
  echo "✅ Model $MODEL_NAME already exists"
else
  echo "📥 Pulling model $MODEL_NAME (this may take a few minutes)..."
  ollama pull "$MODEL_NAME"
  echo "✅ Model $MODEL_NAME ready!"
fi

echo "🎉 Ollama initialization complete!"
