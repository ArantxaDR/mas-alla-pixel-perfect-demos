import { useEffect, useRef, useState, type JSX } from "react";
import './AccessibleDialogDemo.css';

export default function AccessibleDialogModalDemo(): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = (): void => {
      setIsOpen(false);
      triggerRef.current?.focus();
    };

    dialog.addEventListener("close", handleClose);

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  const openModal = (): void => {
    setIsOpen(true);
  };

  const closeModal = (): void => {
    dialogRef.current?.close();
  };

  return (
    <section className="demo-card">
      <h1>Demo 3 · Modal accesible con dialog</h1>
      <p className="caption">
        Ábrelo y navega con Tab y Escape.
      </p>

      <button
        ref={triggerRef}
        className="primary-button"
        onClick={openModal}
      >
        Abrir modal
      </button>

      <div className="background-content">
        <a href="/">Enlace de fondo</a>
        <button type="button">Acción secundaria</button>
        <input type="text" placeholder="Campo del fondo" />
      </div>

      <dialog
        ref={dialogRef}
        className="dialog"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
      >
        <form method="dialog" className="dialog-content">
          <div className="dialog-header">
            <h2 id="dialog-title">Editar reserva</h2>
            <button
              type="submit"
              className="icon-button"
              aria-label="Cerrar modal"
            >
              ×
            </button>
          </div>

          <p id="dialog-description">
            Este modal usa el elemento nativo dialog y devuelve el foco al
            botón que lo abrió.
          </p>

          <label className="field">
            <span>Nombre</span>
            <input type="text" placeholder="Ana Torres" autoFocus />
          </label>

          <label className="field">
            <span>Email</span>
            <input type="email" placeholder="ana@email.com" />
          </label>

          <div className="dialog-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={closeModal}
            >
              Cancelar
            </button>
            <button type="button" className="primary-button">
              Guardar
            </button>
          </div>
        </form>
      </dialog>
    </section>
  );
}