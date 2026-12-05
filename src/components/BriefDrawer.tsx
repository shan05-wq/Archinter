import { Trash2, X } from 'lucide-react';
import type { AestheticDirection, CuratedPiece, RoomCategory, RoomPriority } from '../data/archinterData';
import { ResilientImage } from './ResilientImage';

interface BriefDrawerProps {
  open: boolean;
  onClose: () => void;
  savedPieces: CuratedPiece[];
  selectedRoom: RoomCategory;
  selectedAesthetic: AestheticDirection;
  selectedPriority: RoomPriority;
  onRemovePiece: (id: string) => void;
  onSubmitBriefForQuote: () => void;
}

export function BriefDrawer({
  open,
  onClose,
  savedPieces,
  selectedRoom,
  selectedAesthetic,
  selectedPriority,
  onRemovePiece,
  onSubmitBriefForQuote,
}: BriefDrawerProps) {
  if (!open) return null;

  const estimatedTotal = savedPieces.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1815]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Personal Project Brief"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FAF8F5] h-full border-l border-[#E6DFD5] flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-[#E6DFD5] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#1F1D1A]">
              Your Project Brief
            </h2>
            <p className="text-xs text-[#6B6359] mt-0.5">
              {selectedRoom === 'All' ? 'Whole Home' : selectedRoom} ·{' '}
              {selectedAesthetic === 'All' ? 'Mixed Materials' : selectedAesthetic} ·{' '}
              {selectedPriority}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project brief"
            className="w-10 h-10 rounded-md hover:bg-[#EFEAE2] flex items-center justify-center text-[#1F1D1A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {savedPieces.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-[#D6CEC2] rounded-lg px-6">
              <p className="font-display text-lg text-[#1F1D1A]">
                Your brief is currently empty
              </p>
              <p className="text-sm text-[#6B6359] mt-2 leading-relaxed">
                Save furniture pieces or architectural millwork from your personalized
                feed to share exact references with Archinter.
              </p>
            </div>
          ) : (
            savedPieces.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-3 bg-white border border-[#E6DFD5] rounded-md"
              >
                <div className="w-20 h-20 rounded-sm overflow-hidden shrink-0 bg-[#EFEAE2]">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-medium text-[#1F1D1A] truncate">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemovePiece(item.id)}
                      aria-label={`Remove ${item.name} from brief`}
                      className="text-[#7B7267] hover:text-[#1F1D1A] p-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#6B6359] mt-0.5 truncate">
                    {item.materialSummary}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-[#6B6359] tabular-nums">{item.dimensions}</span>
                    <span className="font-semibold text-[#1F1D1A] tabular-nums">
                      {item.priceDisplay}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-[#E6DFD5] bg-white space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B6359]">
              Estimated Piece Subtotal ({savedPieces.length})
            </span>
            <span className="font-semibold text-[#1F1D1A] tabular-nums">
              ${estimatedTotal.toLocaleString()}
            </span>
          </div>
          <button
            type="button"
            onClick={onSubmitBriefForQuote}
            className="w-full py-3 px-5 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer"
          >
            {savedPieces.length > 0
              ? 'Send Brief & Request Consultation'
              : 'Schedule General Consultation'}
          </button>
        </div>
      </aside>
    </div>
  );
}
