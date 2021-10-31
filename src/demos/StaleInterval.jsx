import { useEffect, useRef, useState } from 'react';

export default function StaleInterval() {
  const [count, setCount] = useState(0);
  const staleLog = useRef([]);
  const [, tick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      staleLog.current.push(`interval sees count=${count}`);
      tick((n) => n + 1);
      setCount((c) => c + 1);
    }, 1200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="panel">
      <p>count: {count}</p>
      <p className="log">
        В колбэке таймера <code>count</code> заморожен (замыкание []). В лог ниже — что
        «видит» интервал. Обновление через <code>setCount(c =&gt; c+1)</code> работает.
      </p>
      <pre className="log">{staleLog.current.slice(-4).join('\n') || 'жди тик…'}</pre>
      <p>
        Фикс: добавить <code>count</code> в deps или не читать <code>count</code> внутри
        интервала.
      </p>
    </section>
  );
}