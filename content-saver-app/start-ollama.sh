#!/bin/bash
set -e

# Start Ollama in the background
/bin/ollama serve &

# Wait a moment for the server to start
sleep 3

# Initialize model
/usr/local/bin/init-ollama.sh

# Keep the container running by waiting for the Ollama process
wait
