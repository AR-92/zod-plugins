/**
 * UUID Generator Tool
 * Generate UUIDs (v4)
 */

export default {
  id: 'uuid',
  name: 'Generate UUID',
  description: 'Generate universally unique identifiers (UUID v4)',
  parameters: {
    type: 'object',
    properties: {
      count: {
        type: 'number',
        description: 'Number of UUIDs to generate',
        default: 1,
        minimum: 1,
        maximum: 100
      },
      uppercase: {
        type: 'boolean',
        description: 'Return UUIDs in uppercase',
        default: false
      }
    }
  },
  execute: async (args) => {
    const count = Math.min(Math.max(1, args.count || 1), 100);
    const uuids = [];

    for (let i = 0; i < count; i++) {
      const uuid = crypto.randomUUID();
      uuids.push(args.uppercase ? uuid.toUpperCase() : uuid);
    }

    return {
      content: [{
        type: 'text',
        text: count === 1
          ? `UUID: ${uuids[0]}`
          : `Generated ${count} UUIDs:\n${uuids.join('\n')}`
      }]
    };
  }
};
