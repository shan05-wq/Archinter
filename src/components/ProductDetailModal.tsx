import { useState } from 'react';
import { Bookmark, Check, X } from 'lucide-react';
import type { CuratedPiece } from '../data/archinterData';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  piece: CuratedPiece | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onRequestPieceQuote: (piece: CuratedPiece) => void;
}

export function ProductDetailModal({
  piece,
  isSaved,
  onToggleSave,
  onClose,
  onRequestPieceQuote,
}: ProductDetailModalProps) {
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);

  if (!piece) return null;

  const activeSwatch = piece.swatches[selectedSwatchIdx] ?? piece.swatches[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1815]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="piece-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close specification view"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/90 text-[#1F1D1A] hover:bg-white flex items-center justify-center border border-[#E6DFD5] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Column */}
        <div className="bg-[#EFEAE2] min-h-[260px] md:min-h-[460px]">
          <ResilientImage
            src={piece.image}
            alt={piece.imageAlt}
            fallbackTitle={piece.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Specification Column */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="text-xs font-medium text-[#6B6359]">
              <span>{piece.category}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{piece.aesthetic}</span>
            </div>

            <h2
              id="piece-modal-title"
              className="font-display text-2xl sm:text-3xl font-medium text-[#1F1D1A] mt-2 leading-tight"
            >
              {piece.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-4">
              <span className="text-lg font-semibold text-[#1F1D1A] tabular-nums">
                {piece.priceDisplay}
              </span>
              <span className="text-xs text-[#6B6359] tabular-nums">
                Lead time: {piece.leadTime}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4E473F]">
              {piece.description}
            </p>

            {/* Material Swatches */}
            <div className="mt-6 pt-5 border-t border-[#E6DFD5]">
              <div className="flex items-center justify-between text-xs text-[#6B6359] mb-3">
                <span className="font-medium text-[#1F1D1A]">Specified Finishes</span>
                <span>{activeSwatch?.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {piece.swatches.map((swatch, idx) => {
                  const active = idx === selectedSwatchIdx;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedSwatchIdx(idx)}
                      aria-label={`Select finish ${swatch.name}`}
                      aria-pressed={active}
                      className={`w-9 h-9 rounded-md border transition-transform cursor-pointer flex items-center justify-center ${
                        active
                          ? 'border-[#1F1D1A] ring-2 ring-[#785E3D]/35 scale-105'
                          : 'border-[#D8CFC3] hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  );
                })}
              </div>
              {activeSwatch && (
                <p className="mt-2.5 text-xs text-[#5E574E]">{activeSwatch.note}</p>
              )}
            </div>

            {/* Dimensions & Architect Note */}
            <div className="mt-5 pt-4 border-t border-[#E6DFD5] space-y-2.5 text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-[#6B6359]">Dimensions</span>
                <span className="font-medium text-[#1F1D1A] tabular-nums">
                  {piece.dimensions}
                </span>
              </div>
              <div className="pt-2">
                <span className="block text-[#6B6359] mb-1">Studio Placement Note</span>
                <p className="text-[#453F38] leading-relaxed">{piece.architectNote}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#E6DFD5]">
            <button
              type="button"
              onClick={() => onToggleSave(piece.id)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                isSaved
                  ? 'bg-[#EFEAE2] border-[#785E3D] text-[#1F1D1A]'
                  : 'bg-white border-[#D6CEC2] text-[#1F1D1A] hover:bg-[#F2EDE6]'
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4 text-[#785E3D]" />
                  Saved to Brief
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  Save to Brief
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onRequestPieceQuote(piece)}
              className="flex-1 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
