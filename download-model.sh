#!/bin/bash
# Script to download DialoGPT-medium model using huggingface-cli

echo "📥 Downloading DialoGPT-medium model from Hugging Face..."
echo "This may take several minutes depending on your internet connection..."
echo ""

# Check if huggingface-cli is installed
if ! command -v huggingface-cli &> /dev/null; then
    echo "❌ huggingface-cli not found"
    echo ""
    echo "Please install it first:"
    echo "  pip install huggingface_hub"
    echo "  # or"
    echo "  pip3 install huggingface_hub"
    exit 1
fi

# Download the model (it will be cached automatically)
huggingface-cli download microsoft/DialoGPT-medium --local-dir ./models/DialoGPT-medium

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Model downloaded successfully!"
    echo "📁 Location: ./models/DialoGPT-medium"
    echo ""
    echo "The model is now ready to use. Transformers.js will find it automatically."
else
    echo ""
    echo "❌ Error downloading model"
    echo "Make sure you have:"
    echo "  1. Internet connection"
    echo "  2. Enough disk space (~1.5GB)"
fi

