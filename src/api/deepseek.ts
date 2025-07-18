export const getDeepSeekResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await fetch('https://your-n8n-domain.com/webhook/deepseek-ai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ speechText: prompt })  // ✅ Corrected field name
    });

    const result = await response.json();

    // Adjust based on your actual webhook output
    return result.data?.reply || 'No response from DeepSeek';
  } catch (error) {
    console.error('Error calling DeepSeek via n8n:', error);
    return 'Error contacting AI service.';
  }
};
