/**
 * Dice Roll Tool
 * Roll dice in NdS format (e.g., 2d6, 1d20)
 */

export default {
  id: 'dice',
  name: 'Roll Dice',
  description: 'Roll dice in NdS format (e.g., 2d6, 1d20, 3d10)',
  parameters: {
    type: 'object',
    properties: {
      dice: {
        type: 'string',
        description: 'Dice notation in NdS format (e.g., "2d6", "1d20")'
      },
      modifier: {
        type: 'number',
        description: 'Modifier to add to the result',
        default: 0
      }
    },
    required: ['dice']
  },
  execute: async (args) => {
    const match = args.dice.match(/^(\d+)d(\d+)$/i);
    
    if (!match) {
      return {
        content: [{
          type: 'text',
          text: 'Invalid dice format. Use NdS format (e.g., 2d6, 1d20, 3d10)'
        }]
      };
    }

    const numDice = parseInt(match[1], 10);
    const numSides = parseInt(match[2], 10);
    const modifier = args.modifier || 0;

    if (numDice < 1 || numDice > 100) {
      return {
        content: [{
          type: 'text',
          text: 'Number of dice must be between 1 and 100'
        }]
      };
    }

    if (numSides < 2 || numSides > 1000) {
      return {
        content: [{
          type: 'text',
          text: 'Number of sides must be between 2 and 1000'
        }]
      };
    }

    const rolls = Array.from({ length: numDice }, () => Math.floor(Math.random() * numSides) + 1);
    const total = rolls.reduce((a, b) => a + b, 0) + modifier;

    const resultText = [
      `${args.dice}${modifier !== 0 ? `+${modifier}` : ''} = ${total}`,
      `Rolls: ${rolls.join(', ')}`,
      modifier !== 0 ? `With modifier: ${total}` : null
    ].filter(Boolean).join('\n');

    return {
      content: [{
        type: 'text',
        text: resultText
      }]
    };
  }
};
