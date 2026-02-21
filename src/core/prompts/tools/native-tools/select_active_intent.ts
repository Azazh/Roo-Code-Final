import { preHook } from '../../../../hooks/preHook';

export interface SelectActiveIntentParams {
  intent_id: string;
}

export function select_active_intent(params: SelectActiveIntentParams): string {
  const result = preHook(params.intent_id);
  if (result instanceof Error) {
    throw result;
  }
  return result;
}

// Tool definition for registration
export const selectActiveIntentTool = {
  name: 'select_active_intent',
  description: 'Loads context for the specified active intent ID.',
  parameters: {
    intent_id: {
      type: 'string',
      description: 'The ID of the active intent to load context for.'
    }
  },
  run: select_active_intent
};
