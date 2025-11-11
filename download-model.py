#!/usr/bin/env python3
"""
Script to download DialoGPT-medium model from Hugging Face
Run with: python3 download-model.py
"""

try:
    from huggingface_hub import snapshot_download
    print("Downloading DialoGPT-medium model from Hugging Face...")
    print("This may take several minutes depending on your internet connection...")
    
    # Download the model to ./models directory
    model_path = snapshot_download(
        repo_id="microsoft/DialoGPT-medium",
        local_dir="./models/DialoGPT-medium",
        local_dir_use_symlinks=False
    )
    
    print(f"\n✅ Model downloaded successfully!")
    print(f"📁 Location: {model_path}")
    print("\nYou can now use the model locally in your application.")
    
except ImportError:
    print("❌ Error: huggingface_hub not installed")
    print("\nPlease install it first:")
    print("  pip install huggingface_hub")
    print("\nOr if you prefer pip3:")
    print("  pip3 install huggingface_hub")
except Exception as e:
    print(f"❌ Error downloading model: {e}")
    print("\nMake sure you have:")
    print("  1. Internet connection")
    print("  2. huggingface_hub installed: pip install huggingface_hub")
    print("  3. Enough disk space (~1.5GB)")

