import { Restaurant, MOCK_RESTAURANTS } from './data';

const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY';

export const getAIRecommendations = async (query: string): Promise<Restaurant[]> => {
  try {
    // For real implementation, you would use OpenAI API:
    /*
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a restaurant assistant. Find matches in our restaurant database.' },
          { role: 'user', content: query }
        ]
      })
    });
    const data = await response.json();
    */

    // Real-time local search as a robust fallback
    const all = MOCK_RESTAURANTS;
    const lowerQuery = query.toLowerCase();
    
    const filtered = all.filter(r => 
      r.name.toLowerCase().includes(lowerQuery) || 
      r.cuisine.toLowerCase().includes(lowerQuery) ||
      r.description.toLowerCase().includes(lowerQuery) ||
      r.address.toLowerCase().includes(lowerQuery)
    );

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return filtered.length > 0 ? filtered : all.slice(0, 2);
  } catch (error) {
    console.error('AI Error:', error);
    return MOCK_RESTAURANTS.slice(0, 2);
  }
};
