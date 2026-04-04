/**
 * Random Choice Tool
 * Pick randomly from a list of options
 */

export default {
  id: 'random-choice',
  name: 'Random Choice',
  description: 'Pick one or more random choices from a list',
  parameters: {
    type: 'object',
    properties: {
      options: {
        type: 'string',
        description: 'Comma-separated options (e.g., "apple, banana, cherry")'
      },
      count: {
        type: 'number',
        description: 'Number of choices to pick',
        default: 1
      }
    },
    required: ['options']
  },
  execute: async (args) => {
    const options = args.options
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    if (options.length < 1) {
      return {
        content: [{
          type: 'text',
          text: 'Please provide at least one option'
        }]
      };
    }

    const count = Math.min(Math.max(1, args.count || 1), options.length);
    
    // Fisher-Yates shuffle for random selection
    const shuffled = [...options];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const chosen = shuffled.slice(0, count);

    return {
      content: [{
        type: 'text',
        text: count === 1
          ? `🎲 I choose: ${chosen[0]}`
          : `🎲 Random choices:\n${chosen.map((c, i) => `${i + 1}. ${c}`).join('\n')}`
      }]
    };
  }
};
