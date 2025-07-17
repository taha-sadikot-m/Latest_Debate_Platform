
export const getDeepSeekResponse = async (prompt: string): Promise<string> => {
  const res = await fetch('http://localhost:3001/api/deepseek', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  });

  const data = await res.json() as { reply: string };
  return data.reply;
};
