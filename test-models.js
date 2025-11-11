/**
 * Test script to find which Hugging Face models work with your API key
 * Run with: node test-models.js
 */

require('dotenv').config({ path: '.env.local' });
const { HfInference } = require('@huggingface/inference');

const apiKey = process.env.HUGGINGFACE_API_KEY;

if (!apiKey) {
  console.error('❌ HUGGINGFACE_API_KEY not found in .env.local');
  process.exit(1);
}

const hf = new HfInference(apiKey);

// List of models to test
const modelsToTest = [
  'google/flan-t5-base',
  'google/flan-t5-small',
  'google/flan-t5-large',
  'microsoft/DialoGPT-small',
  'microsoft/DialoGPT-medium',
  'distilgpt2',
  'gpt2',
  'EleutherAI/gpt-neo-125M',
  'bigscience/bloom-560m',
  'facebook/blenderbot-400M-distill',
];

async function testModel(modelName) {
  try {
    console.log(`\n🧪 Testing: ${modelName}`);
    const response = await hf.textGeneration({
      model: modelName,
      inputs: 'Hello, how are you?',
      parameters: {
        max_new_tokens: 20,
        return_full_text: false,
      },
    });
    console.log(`✅ SUCCESS! Model ${modelName} works!`);
    console.log(`   Response: ${response.generated_text?.substring(0, 50)}...`);
    return true;
  } catch (error) {
    const errorMsg = error.message || String(error);
    if (errorMsg.includes('No Inference Provider')) {
      console.log(`❌ Not available: ${modelName}`);
    } else if (errorMsg.includes('401') || errorMsg.includes('Unauthorized')) {
      console.log(`🔒 Auth error: ${modelName} (check your API key)`);
    } else {
      console.log(`❌ Error: ${modelName} - ${errorMsg.substring(0, 80)}`);
    }
    return false;
  }
}

async function main() {
  console.log('🔍 Testing Hugging Face models...\n');
  console.log(`Using API key: ${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}\n`);
  
  const workingModels = [];
  
  for (const model of modelsToTest) {
    const works = await testModel(model);
    if (works) {
      workingModels.push(model);
    }
    // Small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n' + '='.repeat(60));
  if (workingModels.length > 0) {
    console.log(`\n✅ Found ${workingModels.length} working model(s):`);
    workingModels.forEach(model => {
      console.log(`   - ${model}`);
    });
    console.log('\n💡 Update the MODELS array in src/app/api/chat/route.ts with one of these models!');
  } else {
    console.log('\n❌ No working models found.');
    console.log('\n💡 Try these steps:');
    console.log('   1. Visit https://huggingface.co/models?pipeline_tag=text-generation&inference=true');
    console.log('   2. Look for models with "Inference API" enabled');
    console.log('   3. Test a model by clicking "Deploy" → "Inference API"');
    console.log('   4. Add working models to the MODELS array in src/app/api/chat/route.ts');
  }
  console.log('\n');
}

main().catch(console.error);

