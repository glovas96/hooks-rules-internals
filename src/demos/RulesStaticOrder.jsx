import { useState } from 'react';

function GoodChild({ showExtra }) {
  const [a] = useState(0);
  const [b] = useState(0);
  const [c] = useState(0);
  const extra = showExtra ? c : null;
  void a;
  void b;
  return (
    <p>
      Hooks всегда на верхнем уровне: showExtra={String(showExtra)}, extra={String(extra)}
    </p>
  );
}

// eslint обычно ругается, если hook внутри if — здесь hook вызывается всегда, ветвим только
// использование результата (упрощённо).

export default function RulesStaticOrder() {
  const [show, setShow] = useState(true);

  return (
    <section className="panel">
      <button type="button" onClick={() => setShow((s) => !s)}>
        toggle showExtra
      </button>
      <GoodChild showExtra={show} />
      <p className="log">
        Rules of Hooks: одинаковый порядок вызовов на каждом рендере. Условный{' '}
        <code>if (x) useState()</code> ломает связь fiber ↔ hooks.
      </p>
    </section>
  );
}