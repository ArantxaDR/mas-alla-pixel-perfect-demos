import { useState, type JSX } from "react";
import './InaccessibleModalDemo.css'

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

function Modal({ isOpen, onClose }: ModalProps): JSX.Element | null {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div
        className="modal"
        role="dialog"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title">Editar reserva</h2>
        <p>
          Este modal es visualmente correcto, pero no gestiona el foco.
        </p>

        <label className="field">
          <span>Nombre</span>
          <input type="text" placeholder="Ana Torres" />
        </label>

        <label className="field">
          <span>Email</span>
          <input type="email" placeholder="ana@email.com" />
        </label>

        <div className="modal-actions">
          <button className="secondary-button" onClick={onClose}>
            Cancelar
          </button>
          <button className="primary-button">Guardar</button>
        </div>
      </div>
    </div>
  );
}

export default function InaccessibleModalDemo(): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <section className="demo-card">
      <h1>Demo 3 · Modal sin focus trap</h1>
      <p className="caption">
        Ábrelo y navega con Tab: el foco se escapa al contenido de fondo.
      </p>

      <button className="primary-button" onClick={() => setIsOpen(true)}>
        Abrir modal
      </button>

      <div className="background-content">
        <a href="/">Enlace de fondo</a>
        <button type="button">Acción secundaria</button>
        <input type="text" placeholder="Campo del fondo" />
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </section>
  );
}