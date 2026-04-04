/**
 * HTTP Client MCP
 * Client-side HTTP requests for APIs
 */

export default {
  id: 'http-client-mcp',
  name: 'HTTP Client MCP',
  description: 'Make HTTP requests to APIs from the browser',
  serverType: 'client-side',
  capabilities: ['get', 'post', 'put', 'delete', 'patch'],

  tools: [
    {
      id: 'http-get',
      name: 'HTTP GET',
      description: 'Make a GET request to an API endpoint',
      parameters: {
        type: 'object',
        properties: {
          url: {
            type: 'string',
            description: 'Full URL or endpoint (will be combined with base URL)'
          },
          headers: {
            type: 'object',
            description: 'Request headers',
            additionalProperties: { type: 'string' }
          },
          params: {
            type: 'object',
            description: 'Query parameters',
            additionalProperties: { type: 'string' }
          }
        },
        required: ['url']
      },
      execute: async (args) => {
        try {
          // Build URL with query params
          const url = new URL(args.url);
          if (args.params) {
            Object.entries(args.params).forEach(([key, value]) => {
              url.searchParams.append(key, value);
            });
          }

          const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
              ...args.headers
            }
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
          }

          const data = await response.json();

          return {
            content: [{
              type: 'text',
              text: `Status: ${response.status}\n\n${JSON.stringify(data, null, 2)}`
            }]
          };
        } catch (error) {
          return {
            content: [{
              type: 'text',
              text: `Request failed: ${error.message}`
            }]
          };
        }
      }
    },
    {
      id: 'http-post',
      name: 'HTTP POST',
      description: 'Make a POST request with JSON body',
      parameters: {
        type: 'object',
        properties: {
          url: {
            type: 'string',
            description: 'API endpoint URL'
          },
          body: {
            type: 'object',
            description: 'Request body (JSON)'
          },
          headers: {
            type: 'object',
            description: 'Request headers',
            additionalProperties: { type: 'string' }
          }
        },
        required: ['url', 'body']
      },
      execute: async (args) => {
        try {
          const response = await fetch(args.url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              ...args.headers
            },
            body: JSON.stringify(args.body)
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
          }

          const data = await response.json();

          return {
            content: [{
              type: 'text',
              text: `Status: ${response.status}\n\n${JSON.stringify(data, null, 2)}`
            }]
          };
        } catch (error) {
          return {
            content: [{
              type: 'text',
              text: `Request failed: ${error.message}`
            }]
          };
        }
      }
    },
    {
      id: 'http-request',
      name: 'HTTP Custom Request',
      description: 'Make a custom HTTP request (any method)',
      parameters: {
        type: 'object',
        properties: {
          url: {
            type: 'string',
            description: 'Full URL'
          },
          method: {
            type: 'string',
            description: 'HTTP method',
            enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS']
          },
          headers: {
            type: 'object',
            description: 'Request headers',
            additionalProperties: { type: 'string' }
          },
          body: {
            type: 'string',
            description: 'Request body (for POST/PUT/PATCH)'
          }
        },
        required: ['url', 'method']
      },
      execute: async (args) => {
        try {
          const options = {
            method: args.method,
            headers: {
              'Accept': 'application/json',
              ...args.headers
            }
          };

          if (args.body && ['POST', 'PUT', 'PATCH'].includes(args.method.toUpperCase())) {
            options.body = args.body;
            if (!args.headers?.['Content-Type']) {
              options.headers['Content-Type'] = 'application/json';
            }
          }

          const response = await fetch(args.url, options);
          const text = await response.text();

          let formattedBody;
          try {
            formattedBody = JSON.stringify(JSON.parse(text), null, 2);
          } catch {
            formattedBody = text;
          }

          return {
            content: [{
              type: 'text',
              text: `Status: ${response.status} ${response.statusText}\nHeaders:\n${JSON.stringify(Object.fromEntries(response.headers), null, 2)}\n\nBody:\n${formattedBody}`
            }]
          };
        } catch (error) {
          return {
            content: [{
              type: 'text',
              text: `Request failed: ${error.message}`
            }]
          };
        }
      }
    }
  ],

  async connect() {
    // HTTP client always available in browsers
    return true;
  },

  async disconnect() {
    // Nothing to clean up
  }
};
