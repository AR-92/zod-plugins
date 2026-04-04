/**
 * Web Search Tool
 * Search the web for information
 * Note: Configure your search API key in .env
 */

const SEARCH_API_URL = 'https://api.search.com/search';

export default {
  id: 'web-search',
  name: 'Web Search',
  description: 'Search the web for information using search API',
  parameters: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: 'Search query'
      },
      numResults: {
        type: 'number',
        description: 'Number of results to return',
        default: 5
      }
    },
    required: ['query']
  },
  execute: async (args) => {
    const apiKey = typeof process !== 'undefined' ? process.env.SEARCH_API_KEY : null;
    
    if (!apiKey) {
      return {
        content: [{
          type: 'text',
          text: 'Search API key not configured. Set SEARCH_API_KEY environment variable.'
        }]
      };
    }

    try {
      const response = await fetch(
        `${SEARCH_API_URL}?q=${encodeURIComponent(args.query)}&num=${args.numResults || 5}`,
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`
          }
        }
      );

      if (!response.ok) {
        throw new Error(`Search API error: ${response.status}`);
      }

      const results = await response.json();
      
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(results, null, 2)
        }]
      };
    } catch (error) {
      return {
        content: [{
          type: 'text',
          text: `Search failed: ${error.message}`
        }]
      };
    }
  }
};
