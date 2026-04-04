/**
 * Current Time Tool
 * Get current date and time
 */

export default {
  id: 'time',
  name: 'Current Time',
  description: 'Get current date and time, optionally for a specific timezone',
  parameters: {
    type: 'object',
    properties: {
      timezone: {
        type: 'string',
        description: 'Timezone (e.g., "America/New_York", "UTC")'
      },
      format: {
        type: 'string',
        description: 'Date format: "full", "short", "time", "date"',
        enum: ['full', 'short', 'time', 'date'],
        default: 'full'
      }
    }
  },
  execute: async (args) => {
    const now = new Date();
    
    const formatOptions = {
      full: { dateStyle: 'full', timeStyle: 'long' },
      short: { dateStyle: 'short', timeStyle: 'short' },
      time: { timeStyle: 'long' },
      date: { dateStyle: 'full' }
    };

    const options = args.timezone
      ? { ...formatOptions[args.format || 'full'], timeZone: args.timezone }
      : formatOptions[args.format || 'full'];

    const formatted = now.toLocaleString('en-US', options);
    const timezoneName = args.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;

    return {
      content: [{
        type: 'text',
        text: `Current time in ${timezoneName}: ${formatted}`
      }]
    };
  }
};
