/**
 * Text Transform Tool
 * Transform text (uppercase, lowercase, reverse, etc.)
 */

export default {
  id: 'text-transform',
  name: 'Text Transform',
  description: 'Transform text in various ways',
  parameters: {
    type: 'object',
    properties: {
      text: {
        type: 'string',
        description: 'Text to transform'
      },
      mode: {
        type: 'string',
        description: 'Transformation mode',
        enum: ['upper', 'lower', 'reverse', 'title', 'camel', 'kebab', 'snake', 'length', 'wordcount']
      }
    },
    required: ['text', 'mode']
  },
  execute: async (args) => {
    const transforms = {
      upper: (s) => s.toUpperCase(),
      lower: (s) => s.toLowerCase(),
      reverse: (s) => s.split('').reverse().join(''),
      title: (s) => s.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.substr(1).toLowerCase()),
      camel: (s) => s.toLowerCase().replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : ''),
      kebab: (s) => s.replace(/([a-z])([A-Z])/g, '$1-$2').replace(/[\s_]+/g, '-').toLowerCase(),
      snake: (s) => s.replace(/([a-z])([A-Z])/g, '$1_$2').replace(/[\s-]+/g, '_').toLowerCase(),
      length: (s) => `Length: ${s.length} characters`,
      wordcount: (s) => `Words: ${s.trim().split(/\s+/).filter(Boolean).length}`
    };

    const transform = transforms[args.mode];
    if (!transform) {
      return {
        content: [{
          type: 'text',
          text: `Unknown mode: ${args.mode}. Available: ${Object.keys(transforms).join(', ')}`
        }]
      };
    }

    return {
      content: [{
        type: 'text',
        text: transform(args.text)
      }]
    };
  }
};
