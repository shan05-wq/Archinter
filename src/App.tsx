import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bookmark, Check, Compass, MapPin, SlidersHorizontal } from 'lucide-react';
import {
  CURATED_FEED_PIECES,
  CLIENT_STORIES,
  FEATURED_COLLECTIONS,
  HERO_MEDIA,
  HERO_PILLARS,
  PROCESS_STAGES,
  STUDIO_INFO,
  type AestheticDirection,
  type CuratedPiece,
  type RoomCategory,
  type RoomPriority,
} from './data/archinterData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BriefDrawer } from './components/BriefDrawer';
import { QuoteModal } from './components/QuoteModal';
import { DirectContactBar } from './components/DirectContactBar';

const ROOM_FILTERS: RoomCategory[] = [
  'All',
  'Living Room',
  'Home Office',
  'Bedroom',
  'Decor & Accents',
];

const AESTHETIC_FILTERS: AestheticDirection[] = [
  'All',
  'Warm Minimalist',
  'Smoked Walnut',
  'Sculpted Plaster',
];

const PRIORITY_OPTIONS: RoomPriority[] = [
  'Warm Hosting',
  'Calm & Restorative',
  'Focused Work',
];

const STORAGE_KEY_SAVED = 'archinter_saved_brief_ids_v1';
const STORAGE_KEY_PREFS = 'archinter_feed_prefs_v1';

interface SavedPrefs {
  room: RoomCategory;
  aesthetic: AestheticDirection;
  priority: RoomPriority;
}

export default function App() {
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PREFS);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedPrefs>;
        if (parsed.room && ROOM_FILTERS.includes(parsed.room)) return parsed.room;
      }
    } catch {
      // Ignore storage read failure
    }
    return 'All';
  });

  const [selectedAesthetic, setSelectedAesthetic] = useState<AestheticDirection>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PREFS);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedPrefs>;
        if (parsed.aesthetic && AESTHETIC_FILTERS.includes(parsed.aesthetic)) {
          return parsed.aesthetic;
        }
      }
    } catch {
      // Ignore storage read failure
    }
    return 'All';
  });

  const [selectedPriority, setSelectedPriority] = useState<RoomPriority>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PREFS);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedPrefs>;
        if (parsed.priority && PRIORITY_OPTIONS.includes(parsed.priority)) {
          return parsed.priority;
        }
      }
    } catch {
      // Ignore storage read failure
    }
    return 'Warm Hosting';
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SAVED);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read failure
    }
    return ['piece-midnight-armchair'];
  });

  const [activePiece, setActivePiece] = useState<CuratedPiece | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePiece, setQuotePiece] = useState<CuratedPiece | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(savedIds));
    } catch {
      // Ignore storage write failure
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_PREFS,
        JSON.stringify({
          room: selectedRoom,
          aesthetic: selectedAesthetic,
          priority: selectedPriority,
        }),
      );
    } catch {
      // Ignore storage write failure
    }
  }, [selectedRoom, selectedAesthetic, selectedPriority]);

  const toggleSavePiece = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const savedPieces = useMemo(
    () => CURATED_FEED_PIECES.filter((piece) => savedIds.includes(piece.id)),
    [savedIds],
  );

  const personalizedFeed = useMemo(() => {
    const filtered = CURATED_FEED_PIECES.filter((piece) => {
      const roomMatch = selectedRoom === 'All' || piece.category === selectedRoom;
      const aestheticMatch =
        selectedAesthetic === 'All' || piece.aesthetic === selectedAesthetic;
      return roomMatch && aestheticMatch;
    });

    // Rank matching priority first so the feed feels genuinely tailored
    return [...filtered].sort((a, b) => {
      const aScore = a.priority === selectedPriority ? 1 : 0;
      const bScore = b.priority === selectedPriority ? 1 : 0;
      return bScore - aScore;
    });
  }, [selectedRoom, selectedAesthetic, selectedPriority]);

  const activeFeedRationale = useMemo(() => {
    const priorityMap: Record<RoomPriority, string> = {
      'Warm Hosting':
        'Prioritizes generous seating proportions, tactile Belgian upholstery, and soft 2700K indirect lighting for welcoming gatherings.',
      'Calm & Restorative':
        'Focuses on breathable limewash walls, acoustic linen paneling, and low-glare travertine luminaires that quiet visual noise.',
      'Focused Work':
        'Highlights natural white oak millwork, sealed stone worktops, and ergonomic silhouettes positioned for balanced daylight.',
    };
    return priorityMap[selectedPriority];
  }, [selectedPriority]);

  const jumpToFeedWithCategory = (category: RoomCategory) => {
    setSelectedRoom(category);
    const el = document.getElementById('personal-feed');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openQuoteWithPiece = (piece: CuratedPiece | null) => {
    setActivePiece(null);
    setBriefOpen(false);
    setQuotePiece(piece);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1F1D1A]">
      <Navbar
        onOpenQuote={() => {
          setQuotePiece(null);
          setQuoteOpen(true);
        }}
      />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section id="home" className="relative">
          <div className="relative w-full h-[460px] sm:h-[500px] lg:h-[530px] overflow-hidden bg-[#E8E0D4]">
            <ResilientImage
              src={HERO_MEDIA.image}
              alt={HERO_MEDIA.alt}
              fallbackTitle="Archinter Living Sanctuary"
              className="w-full h-full object-cover object-center"
            />
            {/* Measured left-to-right daylight scrim for >= 7:1 text contrast */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/75 to-[#FAF8F5]/10"
              aria-hidden="true"
            />

            <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-8 flex items-center">
              <div className="max-w-xl pb-12 sm:pb-16">
                <p className="text-xs font-medium tracking-wide text-[#6B5B47]">
                  Archinter · Interior Architecture &amp; Bespoke Spaces
                </p>
                <h1
                  className="font-display font-medium text-[#1F1D1A] mt-3 leading-[1.08] tracking-tight"
                  style={{
                    fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                    textWrap: 'balance',
                  }}
                >
                  Design Your Dream Living Space
                </h1>
                <p className="mt-4 text-base sm:text-lg text-[#453F38] leading-relaxed max-w-md">
                  Tailored interior architecture, custom timber joinery, and tactile furnishings crafted around how you live.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => jumpToFeedWithCategory('All')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    Explore Personal Feed
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#collections"
                    className="inline-flex items-center px-5 py-3 text-sm font-medium text-[#1F1D1A] bg-white/85 hover:bg-white border border-[#D8CFC3] rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    View Spaces
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Overlapping Service / Collection Pillars (Matches reference layout cleanly) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-8 -mt-14 sm:-mt-20 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
              {HERO_PILLARS.map((pillar) => (
                <article
                  key={pillar.id}
                  className="bg-white border border-[#E6DFD5] rounded-lg p-5 shadow-[0_10px_28px_rgba(31,29,26,0.06)] flex gap-4 items-center transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-md overflow-hidden shrink-0 bg-[#EFEAE2]">
                    <ResilientImage
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      fallbackTitle={pillar.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-lg font-medium text-[#1F1D1A] leading-snug">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E574E] line-clamp-3">
                      {pillar.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => jumpToFeedWithCategory(pillar.targetCategory)}
                      className="mt-3 inline-flex items-center justify-center px-4 py-1.5 text-xs font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {pillar.ctaLabel}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* First-Page Direct Call, WhatsApp & Social Channels Strip */}
          <DirectContactBar />
        </section>

        {/* FEATURED COLLECTIONS */}
        <section id="collections" className="max-w-7xl mx-auto px-4 sm:px-8 pt-20 pb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6DFD5] pb-5">
            <div>
              <h2
                className="font-display text-3xl sm:text-4xl font-medium text-[#1F1D1A] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Featured Collections
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5E574E] max-w-2xl">
                Complete spatial compositions pairing custom millwork, lighting plans, and tactile material palettes across four residential and studio zones.
              </p>
            </div>
            <button
              type="button"
              onClick={() => jumpToFeedWithCategory('All')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#785E3D] hover:text-[#1F1D1A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Filter in Personal Feed
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_COLLECTIONS.map((col) => (
              <article
                key={col.id}
                onClick={() => jumpToFeedWithCategory(col.category)}
                className="group bg-white border border-[#E6DFD5] rounded-lg overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(31,29,26,0.07)]"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE2]">
                    <ResilientImage
                      src={col.image}
                      alt={col.imageAlt}
                      fallbackTitle={col.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs text-[#6B6359]">
                      <span>{col.subtitle}</span>
                    </div>
                    <h3 className="font-display text-xl font-medium text-[#1F1D1A] mt-1">
                      {col.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5E574E]">
                      {col.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#F0EAE1] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5" aria-label="Material palette swatches">
                    {col.palette.map((swatch) => (
                      <span
                        key={swatch.name}
                        title={swatch.name}
                        className="w-3.5 h-3.5 rounded-full border border-[#D8CFC3]"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#785E3D] group-hover:text-[#1F1D1A] transition-colors tabular-nums">
                    {col.leadTime}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PERSONALIZED CLIENT FEED & LATEST ARRIVALS */}
        <section
          id="personal-feed"
          className="bg-[#F2EDE6] border-y border-[#E6DFD5] py-16 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#785E3D]">
                  Tailored Client Curation
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-medium text-[#1F1D1A] tracking-tight mt-1"
                  style={{ textWrap: 'balance' }}
                >
                  Your Personal Design Feed
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#524C44] max-w-2xl">
                  Select your room, material aesthetic, and spatial priority below to surface matching furniture, architectural millwork, and finishes for your project brief.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setBriefOpen(true)}
                className="inline-flex items-center gap-2.5 self-start lg:self-auto px-5 py-2.5 text-sm font-medium text-[#1F1D1A] bg-white border border-[#D6CEC2] hover:border-[#785E3D] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Bookmark className="w-4 h-4 text-[#785E3D]" />
                Project Brief
                <span className="font-semibold text-[#785E3D] tabular-nums">
                  ({savedIds.length})
                </span>
              </button>
            </div>

            {/* Interactive Personalization Controls */}
            <div className="mt-8 bg-white border border-[#E6DFD5] rounded-lg p-4 sm:p-5 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Room Filter */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-[#6B6359]">
                    1. Room Focus
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {ROOM_FILTERS.map((room) => {
                      const active = selectedRoom === room;
                      return (
                        <button
                          key={room}
                          type="button"
                          onClick={() => setSelectedRoom(room)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#785E3D] text-white'
                              : 'bg-[#F5F1EB] text-[#4E473F] hover:bg-[#EAE3D8]'
                          }`}
                        >
                          {room}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Aesthetic Filter */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-[#6B6359]">
                    2. Material Direction
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {AESTHETIC_FILTERS.map((aes) => {
                      const active = selectedAesthetic === aes;
                      return (
                        <button
                          key={aes}
                          type="button"
                          onClick={() => setSelectedAesthetic(aes)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#1F1D1A] text-white'
                              : 'bg-[#F5F1EB] text-[#4E473F] hover:bg-[#EAE3D8]'
                          }`}
                        >
                          {aes}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Spatial Priority */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-[#6B6359]">
                    3. How You Live in the Space
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {PRIORITY_OPTIONS.map((prio) => {
                      const active = selectedPriority === prio;
                      return (
                        <button
                          key={prio}
                          type="button"
                          onClick={() => setSelectedPriority(prio)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'border-[#785E3D] bg-[#FAF6F0] text-[#1F1D1A]'
                              : 'border-[#E6DFD5] bg-white text-[#5E574E] hover:border-[#C9BFA9]'
                          }`}
                        >
                          {prio}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Split Layout inspired by Reference Latest Arrivals Band */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Atmospheric Rationale Card */}
              <div className="lg:col-span-4 relative rounded-lg overflow-hidden border border-[#E6DFD5] bg-white flex flex-col justify-between min-h-[340px]">
                <div className="relative h-48 overflow-hidden bg-[#EFEAE2]">
                  <ResilientImage
                    src={HERO_MEDIA.image}
                    alt="Sunlit interior plaster details by Archinter"
                    fallbackTitle="Curated Material Direction"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-5 right-5 text-white">
                    <span className="text-xs font-medium text-white/85">
                      Active Feed Profile
                    </span>
                    <h3 className="font-display text-2xl font-medium">
                      {selectedRoom === 'All' ? 'Whole-Home Mix' : selectedRoom}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#785E3D]">
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>{selectedPriority}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {selectedAesthetic === 'All' ? 'All Palettes' : selectedAesthetic}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#4E473F]">
                      {activeFeedRationale}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EFEAE2] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#6B6359] tabular-nums">
                      {personalizedFeed.length} matching{' '}
                      {personalizedFeed.length === 1 ? 'selection' : 'selections'}
                    </span>
                    <button
                      type="button"
                      onClick={() => openQuoteWithPiece(null)}
                      className="px-4 py-2 text-xs font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Get Inspired &amp; Consult
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Personalized Piece Cards */}
              <div className="lg:col-span-8">
                {personalizedFeed.length === 0 ? (
                  <div className="h-full bg-white border border-[#E6DFD5] rounded-lg p-10 flex flex-col items-center justify-center text-center">
                    <p className="font-display text-2xl text-[#1F1D1A]">
                      No exact match for that combination
                    </p>
                    <p className="mt-2 text-sm text-[#5E574E] max-w-md">
                      Reset material direction to explore all curated pieces for{' '}
                      {selectedRoom}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRoom('All');
                        setSelectedAesthetic('All');
                      }}
                      className="mt-5 px-5 py-2.5 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer"
                    >
                      Reset Feed Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {personalizedFeed.map((piece) => {
                      const isSaved = savedIds.includes(piece.id);
                      const isTopPriority = piece.priority === selectedPriority;

                      return (
                        <article
                          key={piece.id}
                          className="bg-white border border-[#E6DFD5] rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(31,29,26,0.06)]"
                        >
                          <div>
                            <div
                              onClick={() => setActivePiece(piece)}
                              className="aspect-[4/3] overflow-hidden bg-[#EFEAE2] cursor-pointer"
                            >
                              <ResilientImage
                                src={piece.image}
                                alt={piece.imageAlt}
                                fallbackTitle={piece.name}
                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                              />
                            </div>

                            <div className="p-4">
                              <div className="text-xs text-[#6B6359] truncate">
                                <span>{piece.category}</span>
                                <span className="mx-1.5" aria-hidden="true">
                                  ·
                                </span>
                                <span>
                                  {isTopPriority ? `Recommended for ${piece.priority}` : piece.aesthetic}
                                </span>
                              </div>

                              <h3 className="font-display text-lg font-medium text-[#1F1D1A] mt-1 leading-snug">
                                <button
                                  type="button"
                                  onClick={() => setActivePiece(piece)}
                                  className="text-left hover:text-[#785E3D] transition-colors cursor-pointer"
                                >
                                  {piece.name}
                                </button>
                              </h3>

                              <p className="mt-1.5 text-xs text-[#5E574E] leading-relaxed line-clamp-2">
                                {piece.materialSummary}
                              </p>
                            </div>
                          </div>

                          <div className="px-4 pb-4 pt-3 border-t border-[#F2EDE6] space-y-3">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-[#6B6359] tabular-nums">
                                {piece.dimensions}
                              </span>
                              <span className="font-semibold text-[#1F1D1A] tabular-nums">
                                {piece.priceDisplay}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setActivePiece(piece)}
                                className="flex-1 py-2 px-3 text-xs font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                              >
                                View Piece
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleSavePiece(piece.id)}
                                aria-label={
                                  isSaved
                                    ? `Remove ${piece.name} from project brief`
                                    : `Save ${piece.name} to project brief`
                                }
                                aria-pressed={isSaved}
                                className={`px-3 py-2 rounded-md border text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                                  isSaved
                                    ? 'bg-[#EFEAE2] border-[#785E3D] text-[#1F1D1A]'
                                    : 'bg-white border-[#D6CEC2] text-[#524C44] hover:border-[#785E3D]'
                                }`}
                              >
                                {isSaved ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-[#785E3D]" />
                                    Saved
                                  </>
                                ) : (
                                  <>
                                    <Bookmark className="w-3.5 h-3.5" />
                                    Save
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURAL PROCESS & CLIENT PROOF */}
        <section id="process" className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl sm:text-4xl font-medium text-[#1F1D1A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              From Floor Plan to Handover
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5E574E] leading-relaxed">
              Archinter manages architectural drawings, artisan joinery, plaster surfaces, and custom upholstery under one accountable studio team.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="bg-white border border-[#E6DFD5] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#6B6359]">
                    <span className="font-semibold text-[#785E3D] tabular-nums">
                      Step {stage.step}
                    </span>
                    <span className="tabular-nums">{stage.timeline}</span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#1F1D1A] mt-3">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#524C44]">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Adjacent Client Stories (Claim-to-Proof Adjacency) */}
          <div className="mt-12 pt-12 border-t border-[#E6DFD5] grid grid-cols-1 md:grid-cols-2 gap-8">
            {CLIENT_STORIES.map((story) => (
              <blockquote
                key={story.id}
                className="bg-white border border-[#E6DFD5] rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <p className="text-sm sm:text-base leading-relaxed text-[#2F2B26]">
                  “{story.quote}”
                </p>
                <footer className="pt-4 border-t border-[#F0EAE1] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-[#1F1D1A]">
                      {story.clientName}
                    </div>
                    <div className="text-xs text-[#6B6359] mt-0.5">
                      {story.roleAndLocation}
                    </div>
                  </div>
                  <div className="text-xs font-medium text-[#785E3D] tabular-nums">
                    {story.outcomeMetric}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* VISIT ARCHINTER & CONSULTATION CTA */}
        <section
          id="contact"
          className="bg-[#EFEAE2] border-t border-[#E6DFD5] py-16 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium text-[#785E3D]">
                Visit Archinter Studio
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-medium text-[#1F1D1A] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Start Your Space Consultation
              </h2>
              <p className="text-sm sm:text-base text-[#4E473F] max-w-xl leading-relaxed">
                Bring your floor plan or saved project brief to our studio to review stone, timber, and upholstery swatches in person—or request a site walkthrough.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openQuoteWithPiece(null)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request Consultation Quote
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1F1D1A] bg-white border border-[#D6CEC2] hover:border-[#785E3D] rounded-md transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#785E3D]" />
                  Open Google Business Profile
                  <ArrowUpRight className="w-4 h-4 text-[#6B6359]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E6DFD5] rounded-lg p-6 sm:p-7 space-y-4">
              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-[#785E3D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-xl font-medium text-[#1F1D1A]">
                    {STUDIO_INFO.brand}
                  </h3>
                  <p className="text-xs text-[#6B6359] mt-0.5">{STUDIO_INFO.tagline}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0EAE1] space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6359] shrink-0">Studio Address</span>
                  <span className="text-[#1F1D1A] text-right leading-snug">
                    {STUDIO_INFO.address}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6359] shrink-0">Studio Hours</span>
                  <span className="text-[#1F1D1A] font-medium tabular-nums text-right">
                    {STUDIO_INFO.hours}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6359] shrink-0">Services</span>
                  <span className="text-[#1F1D1A] text-right">
                    Architecture, Interior Design &amp; Turnkey Builds
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6359] shrink-0">Directions &amp; Reviews</span>
                  <a
                    href={STUDIO_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#785E3D] hover:underline inline-flex items-center gap-1 text-right"
                  >
                    {STUDIO_INFO.reviewsLabel} on Maps
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="bg-[#FAF8F5] border-t border-[#E6DFD5] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6359]">
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-medium text-[#1F1D1A]">
              Archinter
            </span>
            <span aria-hidden="true">·</span>
            <span>Architecture &amp; Interior Design</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#collections" className="hover:text-[#1F1D1A] transition-colors">
              Collections
            </a>
            <a href="#personal-feed" className="hover:text-[#1F1D1A] transition-colors">
              Personal Feed
            </a>
            <a href="#process" className="hover:text-[#1F1D1A] transition-colors">
              Process
            </a>
            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1F1D1A] transition-colors"
            >
              Google Maps Profile
            </a>
          </div>

          <p>© {new Date().getFullYear()} Archinter. All rights reserved.</p>
        </div>
      </footer>

      {/* MODALS & DRAWERS */}
      <ProductDetailModal
        piece={activePiece}
        isSaved={activePiece ? savedIds.includes(activePiece.id) : false}
        onToggleSave={toggleSavePiece}
        onClose={() => setActivePiece(null)}
        onRequestPieceQuote={(piece) => openQuoteWithPiece(piece)}
      />

      <BriefDrawer
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        savedPieces={savedPieces}
        selectedRoom={selectedRoom}
        selectedAesthetic={selectedAesthetic}
        selectedPriority={selectedPriority}
        onRemovePiece={toggleSavePiece}
        onSubmitBriefForQuote={() => openQuoteWithPiece(null)}
      />

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        savedPieces={savedPieces}
        focusedPiece={quotePiece}
        preferredRoom={selectedRoom}
        preferredPriority={selectedPriority}
      />
    </div>
  );
}
