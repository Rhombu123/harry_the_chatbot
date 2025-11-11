import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import * as path from 'path';

// Path to the Python script
const PYTHON_SCRIPT = path.join(process.cwd(), 'chatbot_model.py');

function runPythonScript(inputData: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const python = spawn('python3', [PYTHON_SCRIPT]);
    let stdout = '';
    let stderr = '';

    python.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    python.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    python.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`Python script exited with code ${code}: ${stderr}`));
      } else {
        resolve(stdout);
      }
    });

    python.on('error', (error) => {
      reject(new Error(`Failed to start Python script: ${error.message}`));
    });

    // Send input data to Python script
    python.stdin.write(inputData);
    python.stdin.end();
  });
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Prepare input data for Python script
    const inputData = {
      message: message,
      conversationHistory: conversationHistory || [],
    };

    // Call Python script to generate response
    const inputJson = JSON.stringify(inputData);
    const stdout = await runPythonScript(inputJson);

    // Parse the response from Python script
    const result = JSON.parse(stdout.trim());
    
    if (result.error) {
      throw new Error(result.error);
    }

    const botResponse = result.message || "I'm sorry, I didn't understand that.";

    return NextResponse.json({ 
      message: botResponse 
    });

  } catch (error: any) {
    console.error('Chat API error:', error);
    
    // Provide more detailed error information
    let errorMessage = 'Failed to generate response';
    if (error.message) {
      errorMessage = error.message;
    } else if (error.cause?.message) {
      errorMessage = error.cause.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    }
    
    // Check for specific error types
    if (errorMessage.includes('python3') || errorMessage.includes('Failed to start')) {
      errorMessage = 'Python 3 not found. Please install Python 3 and the required packages: pip install -r requirements.txt';
    } else if (errorMessage.includes('No module named') || errorMessage.includes('transformers')) {
      errorMessage = 'Python dependencies not installed. Run: pip install -r requirements.txt';
    } else if (errorMessage.includes('ENOENT') || errorMessage.includes('not found')) {
      errorMessage = 'Model file not found. The model is downloading, please wait and try again.';
    } else if (errorMessage.includes('memory') || errorMessage.includes('Memory')) {
      errorMessage = 'Not enough memory to run the model. Try using a smaller model.';
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
