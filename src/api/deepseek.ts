export const getDeepSeekResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await fetch('https://nyagamidesu.app.n8n.cloud/webhook-test/deepseekapihandler', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ speechText: prompt })  // ✅ Corrected field name
    });

    const result: any = await response.json();

    // Adjust based on your actual webhook output
    return result.data?.reply || result.reply || 'No response from DeepSeek';
  } catch (error) {
    console.error('Error calling DeepSeek via n8n:', error);
    return 'Error contacting AI service.';
  }
};
