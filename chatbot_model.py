#!/usr/bin/env python3
"""
Python script to run the chatbot model using Hugging Face transformers
This can use any model from Hugging Face that supports text generation
"""

import sys
import json
from transformers import AutoTokenizer, AutoModelForCausalLM
import torch

# Model configuration - change this to use any model you want
# Using Meta Llama 3 8B - supports chat template
MODEL_NAME = "meta-llama/Meta-Llama-3-8B"  # You can change this to any model that supports chat templates

# Global variables to cache the model (loads once)
tokenizer = None
model = None

def load_model():
    """Load the model and tokenizer (cached after first load)"""
    global tokenizer, model
    if tokenizer is None or model is None:
        print(f"Loading model {MODEL_NAME}...", file=sys.stderr)
        tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
        model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)
        print(f"Model {MODEL_NAME} loaded successfully!", file=sys.stderr)
    return tokenizer, model

def generate_response(message, conversation_history=None):
    """Generate a response using the model with chat template"""
    tokenizer, model = load_model()
    
    # Build messages array for chat template
    messages = []
    
    # Add conversation history
    if conversation_history:
        for msg in conversation_history:
            # Convert to chat template format
            role = msg['role']  # 'user' or 'assistant'
            content = msg['content']
            messages.append({"role": role, "content": content})
    
    # Add current user message
    messages.append({"role": "user", "content": message})
    
    # Apply chat template
    inputs = tokenizer.apply_chat_template(
        messages,
        add_generation_prompt=True,
        tokenize=True,
        return_dict=True,
        return_tensors="pt",
    ).to(model.device)
    
    # Generate response
    with torch.no_grad():
        outputs = model.generate(**inputs, max_new_tokens=100, temperature=0.7, do_sample=True)
    
    # Decode the response (skip the input tokens)
    response = tokenizer.decode(outputs[0][inputs["input_ids"].shape[-1]:], skip_special_tokens=True)
    
    # Clean up the response
    response = response.strip()
    if not response:
        response = "I'm here to help! Could you tell me more?"
    
    return response

if __name__ == "__main__":
    # Read input from stdin
    try:
        input_data = json.loads(sys.stdin.read())
        message = input_data.get("message", "")
        conversation_history = input_data.get("conversationHistory", [])
        
        # Generate response
        response = generate_response(message, conversation_history)
        
        # Output JSON response
        print(json.dumps({"message": response}))
        
    except Exception as e:
        error_response = {"error": str(e)}
        print(json.dumps(error_response))
        sys.exit(1)

