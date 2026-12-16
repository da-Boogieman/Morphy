import { RulesInterface } from './RulesInterface';
import { SecurityInterface } from './security/SecurityInterface';

export function MorphyInterface() {
  return (
    <div className="space-y-8">
      <RulesInterface />
      <SecurityInterface />
    </div>
  );
}
