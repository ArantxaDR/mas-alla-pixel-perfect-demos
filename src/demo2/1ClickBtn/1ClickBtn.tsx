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

export default function SafeSubmitButton(): JSX.Element {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [status, setStatus] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const handleSubmit = async (): Promise<void> => {
        if (isSubmitting) return;

        setIsSubmitting(true);
        setStatus("Enviando...");

        try {
            const result = await fakeSubmit();
            setSubmissions((prev) => [result, ...prev]);
            setStatus("Pedido enviado");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="demo-card">
            <h1>Demo 2 · Botón con salvaguarda</h1>
            <p className="caption">
                Tras el primer clic, el botón se bloquea y evita envíos duplicados.
            </p>

            <button
                className="submit-button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                aria-busy={isSubmitting}
            >
                {isSubmitting ? "Enviando..." : "Enviar pedido"}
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