export const getDeepSeekResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await fetch('https://nyagamidesu.app.n8n.cloud/webhook/deepseekapihandler', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ prompt })
    });

    const result = await response.json();

    // Adjust based on your n8n output structure
    return result.data?.reply || 'No response from DeepSeek';
  } catch (error) {
    console.error('Error calling DeepSeek via n8n:', error);
    return 'Error contacting AI service.';
  }
};