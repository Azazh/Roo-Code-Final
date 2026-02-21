import { selectActiveIntent, buildIntentContextXML } from './selectActiveIntent';

export function preHook(intentId: string): string | Error {
  if (!intentId) {
    return new Error('You must cite a valid active Intent ID.');
  }
  const intent = selectActiveIntent(intentId);
  if (!intent) {
    return new Error('Intent ID not found in active_intents.yaml.');
  }
  return buildIntentContextXML(intent);
}
