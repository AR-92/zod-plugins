/**
 * Calculator Tool
 * Performs mathematical calculations
 */

export default {
  id: 'calculator',
  name: 'Calculator',
  description: 'Perform mathematical calculations',
  parameters: {
    type: 'object',
    properties: {
      expression: {
        type: 'string',
        description: 'Mathematical expression (e.g., 2+2, 10*5, 100/4)'
      }
    },
    required: ['expression']
  },
  execute: async (args) => {
    try {
      // Safe evaluation - only allow math characters
      const sanitized = args.expression.replace(/[^0-9+\-*/.() ]/g, '');
      const result = Function('"use strict"; return (' + sanitized + ')')();
      return {
        content: [{
          type: 'text',
          text: `${args.expression} = ${result}`
        }]
      };
    } catch (error) {
      return {
        content: [{
          type: 'text',
          text: `Error: ${error.message}`
        }]
      };
    }
  }
};
