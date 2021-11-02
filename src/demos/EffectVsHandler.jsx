import { useEffect, useState } from 'react';

export default function EffectVsHandler() {
  const [clicks, setClicks] = useState(0);
  const [viaEffect, setViaEffect] = useState(0);

  useEffect(() => {
    setViaEffect(clicks * 10);
  }, [clicks]);

  return (
    <section className="panel">
      <p>
        Клики: {clicks}. <code>viaEffect = clicks * 10</code> → {viaEffect}
      </p>
      <button type="button" onClick={() => setClicks((c) => c + 1)}>
        + click
      </button>
      <p className="log">
        Производное значение можно считать при рендере:{' '}
        <code>const derived = clicks * 10</code> — без лишнего effect. Effect тут только
        чтобы показать лишний проход и риск рассинхрона при async.
      </p>
      <p>Производное при рендере: {clicks * 10}</p>
    </section>
  );
}