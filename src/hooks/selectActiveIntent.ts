import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

export interface IntentContext {
  constraints: string[];
  owned_scope: string[];
}

export function selectActiveIntent(intentId: string): IntentContext | null {
  const intentsPath = path.resolve(
    process.cwd(),
    '.orchestration/active_intents.yaml'
  );
  if (!fs.existsSync(intentsPath)) return null;
  const file = fs.readFileSync(intentsPath, 'utf8');
  const data = yaml.load(file) as any;
  const activeIntents = data.active_intents || [];
  const intent = activeIntents.find((i: any) => i.id === intentId);
  if (!intent) return null;
  return {
    constraints: intent.constraints || [],
    owned_scope: intent.owned_scope || [],
  };
}

export function buildIntentContextXML(intent: IntentContext): string {
  return `<intent_context>\n  <constraints>${intent.constraints.join(', ')}</constraints>\n  <scope>${intent.owned_scope.join(', ')}</scope>\n</intent_context>`;
}
