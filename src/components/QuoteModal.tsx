import { useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { STUDIO_INFO, type CuratedPiece, type RoomCategory, type RoomPriority } from '../data/archinterData';

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  savedPieces: CuratedPiece[];
  focusedPiece?: CuratedPiece | null;
  preferredRoom: RoomCategory;
  preferredPriority: RoomPriority;
}

interface FormState {
  fullName: string;
  contact: string;
  projectType: string;
  areaSqFt: string;
  notes: string;
}

export function QuoteModal({
  open,
  onClose,
  savedPieces,
  focusedPiece,
  preferredRoom,
  preferredPriority,
}: QuoteModalProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    contact: '',
    projectType: 'Full Room Interior Design',
    areaSqFt: '',
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!open) return null;

  const attachedPieces = focusedPiece
    ? [focusedPiece, ...savedPieces.filter((p) => p.id !== focusedPiece.id)]
    : savedPieces;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = form.fullName.trim();
    const trimmedContact = form.contact.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isValidPhone = /^[+\d\s()-]{7,}$/.test(trimmedContact);
    if (!isValidEmail && !isValidPhone) {
      setError('Please enter a valid email address or phone number.');
      return;
    }

    setError(null);
    const refNumber = `ARC-${Math.floor(1040 + Math.random() * 8900)}`;
    setSubmittedRef(refNumber);
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setError(null);
    setForm({
      fullName: '',
      contact: '',
      projectType: 'Full Room Interior Design',
      areaSqFt: '',
      notes: '',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1815]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close consultation dialog"
          className="absolute top-4 right-4 w-10 h-10 rounded-md hover:bg-[#EFEAE2] flex items-center justify-center text-[#1F1D1A] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedRef ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#ECE5DA] text-[#785E3D] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2
              id="quote-modal-title"
              className="font-display text-2xl font-medium text-[#1F1D1A]"
            >
              Consultation Request Received
            </h2>
            <p className="text-sm text-[#4E473F] max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-medium text-[#1F1D1A]">{form.fullName}</span>.
              Reference <span className="font-medium text-[#1F1D1A] tabular-nums">{submittedRef}</span>{' '}
              has been logged with our design team for{' '}
              <span className="font-medium text-[#1F1D1A]">{form.projectType}</span>.
            </p>
            <div className="bg-white border border-[#E6DFD5] rounded-md p-4 text-left text-xs text-[#5E574E] space-y-1.5">
              <div>
                <span className="text-[#1F1D1A] font-medium">Feed Preference:</span>{' '}
                {preferredRoom === 'All' ? 'Whole Home' : preferredRoom} · {preferredPriority}
              </div>
              {attachedPieces.length > 0 && (
                <div>
                  <span className="text-[#1F1D1A] font-medium">Attached References:</span>{' '}
                  {attachedPieces.map((p) => p.name).join(', ')}
                </div>
              )}
              <div>
                <span className="text-[#1F1D1A] font-medium">Next Step:</span> An Archinter
                interior architect will reach out at {form.contact} within one business day.
              </div>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={STUDIO_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#168344] hover:bg-[#126F39] rounded-md transition-colors"
              >
                WhatsApp Studio
              </a>
              <a
                href={STUDIO_INFO.primaryPhoneHref}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#1F1D1A] bg-white border border-[#D6CEC2] hover:border-[#785E3D] rounded-md transition-colors tabular-nums"
              >
                Call {STUDIO_INFO.primaryPhoneDisplay}
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer"
              >
                Return to Studio
              </button>
            </div>
          </div>
        ) : (
          <>
            <div>
              <h2
                id="quote-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium text-[#1F1D1A]"
              >
                Request a Design Consultation
              </h2>
              <p className="text-sm text-[#5E574E] mt-1.5 leading-relaxed">
                Share your space details and saved references to receive a tailored scope,
                timeline, and material proposal from Archinter.
              </p>
            </div>

            {attachedPieces.length > 0 && (
              <div className="mt-4 p-3.5 bg-[#F2EDE6] border border-[#E6DFD5] rounded-md text-xs text-[#453F38]">
                <span className="font-semibold text-[#1F1D1A]">
                  Included in Brief ({attachedPieces.length}):
                </span>{' '}
                {attachedPieces.map((p) => p.name).join(' · ')}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-medium text-[#3D3832] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Ayesha Khan"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEC2] rounded-md text-[#1F1D1A] placeholder:text-[#9A9186] focus:outline-none focus:border-[#785E3D]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-contact"
                    className="block text-xs font-medium text-[#3D3832] mb-1.5"
                  >
                    Email or Phone Number
                  </label>
                  <input
                    id="quote-contact"
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    placeholder="name@example.com or +92 300..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEC2] rounded-md text-[#1F1D1A] placeholder:text-[#9A9186] focus:outline-none focus:border-[#785E3D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-area"
                    className="block text-xs font-medium text-[#3D3832] mb-1.5"
                  >
                    Approximate Space Area
                  </label>
                  <input
                    id="quote-area"
                    type="text"
                    value={form.areaSqFt}
                    onChange={(e) => setForm({ ...form, areaSqFt: e.target.value })}
                    placeholder="e.g. 2,400 sq ft"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEC2] rounded-md text-[#1F1D1A] placeholder:text-[#9A9186] focus:outline-none focus:border-[#785E3D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-scope"
                  className="block text-xs font-medium text-[#3D3832] mb-1.5"
                >
                  Project Scope
                </label>
                <select
                  id="quote-scope"
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEC2] rounded-md text-[#1F1D1A] focus:outline-none focus:border-[#785E3D]"
                >
                  <option>Full Room Interior Design</option>
                  <option>Turnkey Residential Architecture &amp; Interiors</option>
                  <option>Commercial Studio / Executive Office</option>
                  <option>Custom Furniture &amp; Millwork Package</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-medium text-[#3D3832] mb-1.5"
                >
                  Space Goals &amp; Timeline
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Tell us about natural light, preferred woods or stone, and target move-in date..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEC2] rounded-md text-[#1F1D1A] placeholder:text-[#9A9186] focus:outline-none focus:border-[#785E3D]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#9A3412]">
                  {error}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#524C44] hover:text-[#1F1D1A] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
