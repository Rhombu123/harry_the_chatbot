# Harry Chatbot

A conversational chatbot named Harry, powered by local AI models. **No API keys required - runs completely free on your computer!**

## Getting Started

### Prerequisites

- **Python 3.7+** installed on your system
- **Node.js** and **npm** installed

### Setup

1. **Install Python dependencies:**

```bash
pip install -r requirements.txt
# or
pip3 install -r requirements.txt
```

2. **Install Node.js dependencies:**

```bash
npm install
```

3. **Run the development server:**

```bash
npm run dev
```

4. **Open [http://localhost:3000](http://localhost:3000)** with your browser to see Harry in action!

**Note:** The first time you send a message, the model will download automatically (this may take a few minutes). After that, it will be cached and load much faster.

### Manual Model Download (Optional)

If you prefer to download the model manually before running the app:

**Option 1: Using Python (Recommended)**
```bash
# Install huggingface_hub if you haven't already
pip install huggingface_hub

# Run the download script
python3 download-model.py
```

**Option 2: Using huggingface-cli**
```bash
# Install huggingface_hub
pip install huggingface_hub

# Download the model
./download-model.sh
# or manually:
huggingface-cli download microsoft/DialoGPT-medium
```

The model will be cached and Transformers.js will automatically find it.

## Features

- **100% Free** - Runs locally, no API costs
- **No API Keys Required** - Works completely offline after initial download
- Conversational AI powered by local models
- Clean, modern UI with dark mode support
- Conversation history tracking
- Fast responses after initial model load

## Changing the Model

The chatbot uses `openai-community/gpt2` by default. You can change it to **any Hugging Face model** by editing `chatbot_model.py`:

```python
MODEL_NAME = "openai-community/gpt2"  # Change this to any model
```

### Recommended Models:

- `openai-community/gpt2` - Default, reliable (~500MB)
- `microsoft/DialoGPT-medium` - Best for conversations (~1.5GB, requires ~3GB RAM)
- `microsoft/DialoGPT-small` - Good conversations, smaller (~500MB)
- `gpt2-medium` - Better quality than GPT-2 (~1.4GB)
- Any other model from [Hugging Face](https://huggingface.co/models?pipeline_tag=text-generation)

**Note:** 
- Larger models will take longer to download and use more memory
- The model will automatically download on first use
- Models are cached in `~/.cache/huggingface/` after download

## Technology Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Python 3** - Model inference
- **Hugging Face Transformers** - AI model library
- **PyTorch** - Deep learning framework
- **Hugging Face Models** - Pre-trained models (downloaded automatically)

## Troubleshooting

### Model Download Issues

If the model fails to download:
- Check your internet connection
- The model will be cached in `node_modules/@xenova/transformers/.cache/` after first download
- You can manually clear the cache and re-download if needed

### Slow Response Times

- The first request will be slow as the model loads (30-60 seconds)
- Subsequent requests should be much faster (1-5 seconds)
- If responses are consistently slow, try a smaller model like `Xenova/distilgpt2`

### Memory Issues

If you get "out of memory" errors:
- Use a smaller model (`Xenova/distilgpt2` is the smallest)
- Close other applications to free up RAM
- The model needs about 1-2GB of RAM to run

### Model Not Found

If you see "model not found" errors:
- Make sure the model name starts with `Xenova/` (these are optimized for Transformers.js)
- Check that the model name is spelled correctly
- Visit https://huggingface.co/models to find available models

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
