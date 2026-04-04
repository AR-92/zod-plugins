/**
 * Fetch URL Tool
 * Get content from a URL
 */

export default {
  id: 'fetch-url',
  name: 'Fetch URL',
  description: 'Fetch and extract content from a URL',
  parameters: {
    type: 'object',
    properties: {
      url: {
        type: 'string',
        description: 'URL to fetch'
      },
      extractText: {
        type: 'boolean',
        description: 'Extract only text content',
        default: true
      }
    },
    required: ['url']
  },
  execute: async (args) => {
    try {
      const parsedUrl = new URL(args.url);
      
      // Only allow HTTP/HTTPS
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        return {
          content: [{
            type: 'text',
            text: 'Only HTTP and HTTPS URLs are supported'
          }]
        };
      }

      const response = await fetch(args.url, {
        headers: {
          'Accept': 'text/html,application/xhtml+xml'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const html = await response.text();
      
      // Simple text extraction (in production, use a proper HTML parser)
      const text = args.extractText !== false
        ? html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 2000)
        : html;

      return {
        content: [{
          type: 'text',
          text: `Content from ${parsedUrl.hostname}:\n\n${text}${text.length >= 2000 ? '...(truncated)' : ''}`
        }]
      };
    } catch (error) {
      return {
        content: [{
          type: 'text',
          text: `Failed to fetch URL: ${error.message}`
        }]
      };
    }
  }
};
