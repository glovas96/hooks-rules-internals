import { useState } from 'react';
import StaleInterval from './demos/StaleInterval.jsx';
import EffectVsHandler from './demos/EffectVsHandler.jsx';
import RulesStaticOrder from './demos/RulesStaticOrder.jsx';

const DEMOS = [
  { id: 'stale', label: 'stale closure', View: StaleInterval },
  { id: 'effect', label: 'effect vs handler', View: EffectVsHandler },
  { id: 'rules', label: 'порядок hooks', View: RulesStaticOrder },
];

export default function App() {
  const [active, setActive] = useState('stale');
  const demo = DEMOS.find((d) => d.id === active) ?? DEMOS[0];
  const { View } = demo;

  return (
    <div className="app">
      <h1>Hooks internals</h1>
      <nav aria-label="Демо">
        {DEMOS.map((d) => (
          <button
            key={d.id}
            type="button"
            className={d.id === active ? 'is-active' : ''}
            onClick={() => setActive(d.id)}
          >
            {d.label}
          </button>
        ))}
      </nav>
      <View />
    </div>
  );
}