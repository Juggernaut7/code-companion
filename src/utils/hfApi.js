import axios from 'axios';

const HF_API_TOKEN = import.meta.env.VITE_HF_API_TOKEN;
const HF_ROUTER_BASE_URL = 'https://router.huggingface.co/v1';

const hfApi = axios.create({
  baseURL: HF_ROUTER_BASE_URL,
  headers: {
    'Authorization': `Bearer ${HF_API_TOKEN}`,
    'Content-Type': 'application/json',
  },
});

export const generateCode = async (promptText) => {
  if (!HF_API_TOKEN) {
    console.error('Hugging Face API token is not set.');
    throw new Error('API token missing. Please check your .env file.');
  }
  
  // Changed to a working model: Mistral-7B-Instruct-v0.2
  const modelId = 'zai-org/GLM-4.5:novita';

  try {
    const response = await hfApi.post('/chat/completions', {
      model: modelId,
      messages: [
        {
          role: "system",
          content: "You are a coding assistant. Your task is to generate ONLY the code for a frontend component based on the user's request. Respond with separate Markdown code blocks for HTML, CSS, and JavaScript. Do not include any extra text or explanations. Your response should strictly follow this format: ```html\n...\n```\n```css\n...\n```\n```javascript\n...\n```",
        },
        {
          role: "user",
          content: promptText,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    if (response.data && response.data.choices && response.data.choices.length > 0 && response.data.choices[0].message?.content) {
      return response.data.choices[0].message.content;
    } else {
      throw new Error('AI did not return a valid response.');
    }
  } catch (error) {
    console.error('Error generating AI response:', error.response ? error.response.data : error.message);
    throw new Error('Failed to get AI response. Check your API key or model availability.');
  }
};