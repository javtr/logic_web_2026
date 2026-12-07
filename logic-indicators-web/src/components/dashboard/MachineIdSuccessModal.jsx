// src/components/dashboard/MachineIdSuccessModal.jsx
// Modal de confirmación tras actualizar correctamente el NinjaTrader Machine ID.
// Indica al usuario que el ID quedó guardado y que debe recargar sus indicadores
// o el gráfico en NinjaTrader 8 para aplicar los cambios.
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, RefreshCw, X } from 'lucide-react';
import { Button } from '../Button';

export const MachineIdSuccessModal = ({ isOpen, onClose, machineId = '', t }) => {
  const okButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Diferir el foco para que el Enter del submit no cierre el modal en el mismo evento.
    const focusTimer = setTimeout(() => {
      okButtonRef.current?.focus();
    }, 0);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="machine-id-success-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-dark-800 border border-dark-700 rounded-2xl p-6 md:p-7 shadow-2xl text-text-main"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t('dashboard.machineId.successModal.closeAria')}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-text-muted hover:text-text-main hover:bg-dark-700/70 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 shadow-lg shadow-emerald-500/10">
            <CheckCircle2 size={30} />
          </div>

          <h3
            id="machine-id-success-title"
            className="text-xl font-bold text-text-main mb-2"
          >
            {t('dashboard.machineId.successModal.title')}
          </h3>

          <p className="text-sm text-text-muted leading-relaxed mb-4">
            {t('dashboard.machineId.successModal.message')}
          </p>

          <div className="w-full rounded-xl bg-accent-secondary/10 border border-accent-secondary/25 p-3.5 mb-4 flex items-start gap-3 text-left">
            <RefreshCw size={18} className="text-accent-secondary shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-text-main leading-relaxed">
              {t('dashboard.machineId.successModal.reloadInstruction')}
            </p>
          </div>

          {machineId && (
            <div className="w-full rounded-xl bg-dark-900 border border-dark-700 px-3.5 py-2.5 mb-5 text-left">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block mb-1">
                {t('dashboard.machineId.successModal.savedIdLabel')}
              </span>
              <code className="text-xs font-mono text-accent-primary break-all">
                {machineId}
              </code>
            </div>
          )}

          <Button
            ref={okButtonRef}
            type="button"
            variant="primary"
            onClick={onClose}
            className="w-full"
          >
            {t('dashboard.machineId.successModal.okButton')}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};
