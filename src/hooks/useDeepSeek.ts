export const useGabbarBot = () => {
  const getReply = async (message: string): Promise<string> => {
    const response = await fetch('http://localhost:5000/api/deepseek', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();
    return data.reply;
  };

  return { getReply };
};
