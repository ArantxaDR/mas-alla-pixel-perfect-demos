import { useState, type JSX } from "react";
import '../../styles.css'

type Submission = {
  id: number;
  timestamp: string;
};

function fakeSubmit(): Promise<Submission> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        id: Math.floor(Math.random() * 100000),
        timestamp: new Date().toLocaleTimeString()
      });
    }, 1200);
  });
}

export default function DoubleClickButtonNoGuard(): JSX.Element {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [status, setStatus] = useState<string>("");

  const handleSubmit = async (): Promise<void> => {
    setStatus("");

    const result = await fakeSubmit();

    setSubmissions((prev) => [result, ...prev]);
    setStatus("Pedido enviado");
  };

  return (
    <section className="demo-card">
      <h1>Demo 2 · Botón sin salvaguarda</h1>
      <p className="caption">
        Haz doble clic rápido y verás dos envíos.
      </p>

      <button className="submit-button" onClick={handleSubmit}>
        Enviar pedido
      </button>

      <p className="status">{status}</p>

      <div className="results">
        <h2>Envíos registrados</h2>

        {submissions.length === 0 ? (
          <p className="empty">Todavía no hay envíos.</p>
        ) : (
          <ul className="submission-list">
            {submissions.map((submission) => (
              <li key={`${submission.id}-${submission.timestamp}`}>
                Pedido #{submission.id} · {submission.timestamp}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}