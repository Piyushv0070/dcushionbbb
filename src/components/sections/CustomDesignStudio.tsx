import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  MessageCircle,
  Check,
  Ruler,
  Palette,
  Scissors,
  Send,
  CheckCircle2,
  Copy,
  RotateCcw
} from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../../utils/whatsapp';

type CustomProductKind =
  | 'Sofa Cover'
  | 'Bedsheet'
  | 'Cushion Cover'
  | 'Table Cover / Runner'
  | 'Fridge / Appliance Cover'
  | 'Complete Room Combo';

interface ProductTypeOption {
  label: CustomProductKind;
  icon: string;
  sizePresets: string[];
  defaultSize: string;
  measurementHint: string;
}

const PRODUCT_TYPES: ProductTypeOption[] = [
  {
    label: 'Sofa Cover',
    icon: '🛋️',
    sizePresets: ['1 Seater', '2 Seater', '3 Seater', '3+2 Seater', 'L-Shape / Sectional', 'Custom Dimensions'],
    defaultSize: '3+2 Seater',
    measurementHint: 'e.g. Seat depth 28", back height 32", with arm covers'
  },
  {
    label: 'Bedsheet',
    icon: '🛏️',
    sizePresets: ['Single (60x90 in)', 'Queen (90x108 in)', 'King (108x108 in)', 'Fitted 8" Mattress', 'Fitted 12" Mattress', 'Custom Dimensions'],
    defaultSize: 'King (108x108 in)',
    measurementHint: 'e.g. 72x78 inch bed with 10-inch mattress height + 4 pillow covers'
  },
  {
    label: 'Cushion Cover',
    icon: '🌸',
    sizePresets: ['12x12 in', '16x16 in', '18x18 in', '20x20 in', '12x20 Lumbar', 'Custom Dimensions'],
    defaultSize: '16x16 in',
    measurementHint: 'e.g. Set of 5 cushions (three 16x16 and two 12x20 lumbar)'
  },
  {
    label: 'Table Cover / Runner',
    icon: '🍽️',
    sizePresets: ['4 Seater', '6 Seater', '8 Seater', 'Round Table', 'Runner + 6 Napkins', 'Custom Dimensions'],
    defaultSize: '6 Seater',
    measurementHint: 'e.g. Oval glass table 60x38 inches with 8-inch overhang'
  },
  {
    label: 'Fridge / Appliance Cover',
    icon: '🧊',
    sizePresets: ['Single Door', 'Double Door', 'Side-by-Side', 'Microwave / Oven', 'Washing Machine', 'Custom Dimensions'],
    defaultSize: 'Double Door',
    measurementHint: 'e.g. 42x23 inches top with 6 side pockets + 2 handle wraps'
  },
  {
    label: 'Complete Room Combo',
    icon: '🏡',
    sizePresets: ['Living Room Set', 'Master Bedroom Set', 'Dining + Kitchen Set', 'Wedding Trousseau', 'Custom Dimensions'],
    defaultSize: 'Living Room Set',
    measurementHint: 'e.g. Matching 3+2 sofa cover + 5 pompom cushions + center table runner'
  }
];

const FABRICS = [
  '100% Pure Mulmul Cotton',
  'Heavy Slub Cotton',
  'Duck Canvas (Slip-Proof)',
  'Quilted 3-Layer Cotton'
];

const COLOR_SWATCHES = [
  { name: 'Mango Yellow', hex: '#FFAA1D' },
  { name: 'Rani Pink', hex: '#E21A63' },
  { name: 'Desert Sage', hex: '#5F8D76' },
  { name: 'Terracotta Clay', hex: '#C2593F' },
  { name: 'Ivory Cream', hex: '#F3E7D3' },
  { name: 'Indigo Blue', hex: '#284B70' },
  { name: 'Multi / Custom Shade', hex: 'linear-gradient(135deg, #E21A63, #FFAA1D, #5F8D76)' }
];

const CRAFT_STYLES = [
  'Kantha Running Stitch',
  'Oversized Wool Pompoms',
  'Lucknowi Chikankari',
  'Kutch Shisha Mirror Work',
  'Gathered Cotton Ruffles',
  'Botanical / Floral Motifs',
  'Hand-Tied Corner Tassels',
  'Scalloped Cutwork Edge'
];

export const CustomDesignStudio: React.FC = () => {
  const [productType, setProductType] = useState<CustomProductKind>('Cushion Cover');
  const [selectedSize, setSelectedSize] = useState<string>('16x16 in');
  const [exactMeasurements, setExactMeasurements] = useState<string>('');
  const [selectedFabric, setSelectedFabric] = useState<string>(FABRICS[1]);
  const [selectedColor, setSelectedColor] = useState<string>('Mango Yellow');
  const [selectedCrafts, setSelectedCrafts] = useState<string[]>([
    'Oversized Wool Pompoms',
    'Botanical / Floral Motifs'
  ]);
  const [monogramText, setMonogramText] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('2');
  const [needsDescription, setNeedsDescription] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');

  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string>('');
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);

  const activeProductConfig = useMemo(
    () => PRODUCT_TYPES.find((p) => p.label === productType) || PRODUCT_TYPES[0],
    [productType]
  );

  const activeSwatch = useMemo(
    () => COLOR_SWATCHES.find((c) => c.name === selectedColor) || COLOR_SWATCHES[0],
    [selectedColor]
  );

  const handleProductTypeChange = (nextType: ProductTypeOption) => {
    setProductType(nextType.label);
    setSelectedSize(nextType.defaultSize);
    setSubmittedRefId(null);
  };

  const toggleCraft = (craft: string) => {
    setSelectedCrafts((prev) =>
      prev.includes(craft) ? prev.filter((c) => c !== craft) : [...prev, craft]
    );
  };

  const buildBriefText = () => {
    const lines = [
      `Namaste Embroide X Cushion Team! 🧵✨`,
      `I would like to customize a handcrafted piece with my exact requirements:`,
      ``,
      `*Product Type:* ${productType}`,
      `*Size / Fit:* ${selectedSize}`,
      exactMeasurements.trim() ? `*Exact Measurements:* ${exactMeasurements.trim()}` : null,
      `*Quantity:* ${quantity || '1'}`,
      `*Preferred Fabric:* ${selectedFabric}`,
      `*Color Palette:* ${selectedColor}`,
      selectedCrafts.length > 0 ? `*Design & Craft Styles:* ${selectedCrafts.join(', ')}` : null,
      monogramText.trim() ? `*Monogram / Initials:* "${monogramText.trim()}"` : null,
      needsDescription.trim()
        ? `\n*My Needs & Design Vision:*\n${needsDescription.trim()}`
        : null,
      customerName.trim() || customerPhone.trim()
        ? `\n*Customer Contact:* ${customerName.trim() || 'Guest'}${customerPhone.trim() ? ` (+91 ${customerPhone.trim()})` : ''}`
        : null,
      ``,
      `Please share design feasibility, sample thread colors, price quote, and timeline! 🙏`
    ].filter((line) => line !== null);

    return lines.join('\n');
  };

  const handleSendWhatsApp = () => {
    const message = buildBriefText();
    const url = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleSaveBrief = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!needsDescription.trim() && !exactMeasurements.trim()) {
      setFormError('Please describe your design needs or enter your custom measurements so our artisans know what to craft.');
      return;
    }

    const refId = `BESPOKE-${Date.now().toString().slice(-5)}`;
    const payload = {
      refId,
      createdAt: new Date().toISOString(),
      productType,
      selectedSize,
      exactMeasurements: exactMeasurements.trim(),
      selectedFabric,
      selectedColor,
      selectedCrafts,
      monogramText: monogramText.trim(),
      quantity,
      needsDescription: needsDescription.trim(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim()
    };

    try {
      const existing = JSON.parse(localStorage.getItem('exc_custom_requests') || '[]');
      localStorage.setItem('exc_custom_requests', JSON.stringify([payload, ...existing]));
    } catch {
      // Ignore storage failures
    }

    setSubmittedRefId(refId);
  };

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(buildBriefText());
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 1800);
  };

  const handleReset = () => {
    setExactMeasurements('');
    setMonogramText('');
    setNeedsDescription('');
    setSubmittedRefId(null);
    setFormError('');
  };

  return (
    <section
      id="custom-design-section"
      className="py-16 bg-gradient-to-b from-[#FFF4E8] via-[#FFF9F2] to-white border-y border-artisan-sand relative overflow-hidden"
    >
      {/* Soft decorative glow */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-artisan-mango/15 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-artisan-pink/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-artisan-rani/10 border border-artisan-rani/25 px-3.5 py-1 rounded-full text-xs font-bold text-artisan-rani mb-3">
            <Sparkles className="w-3.5 h-3.5 text-artisan-mango fill-artisan-mango" />
            <span>Bespoke Customization Studio</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-artisan-navy">
            Customize Your Piece,{' '}
            <span className="text-artisan-rani font-display italic">Exactly How You Imagine It</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Need non-standard sofa dimensions, deep-pocket fitted sheets, matching fridge pockets, or your own motifs & initials? Tell us your exact needs below and our master artisans will stitch it for you in 5–7 days.
          </p>
        </div>

        {/* Main Grid: Customizer Controls (Left) + Live Design Brief Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column */}
          <motion.form
            onSubmit={handleSaveBrief}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-7 border border-artisan-sand shadow-md space-y-6"
          >
            {/* Step 1: Product Type */}
            <div className="space-y-2.5">
              <label className="text-xs font-black uppercase tracking-wider text-artisan-navy flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-artisan-rani text-white inline-flex items-center justify-center text-[10px]">
                  1
                </span>
                <span>What would you like to customize?</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PRODUCT_TYPES.map((item) => {
                  const active = productType === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleProductTypeChange(item)}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2 ${
                        active
                          ? 'bg-artisan-navy text-white border-artisan-navy shadow-sm'
                          : 'bg-artisan-cream/60 text-artisan-navy border-artisan-sand hover:border-artisan-rani'
                      }`}
                    >
                      <span className="text-lg shrink-0">{item.icon}</span>
                      <span className="text-xs font-bold leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Dimensions & Fit */}
            <div className="space-y-3 pt-2 border-t border-artisan-sand/60">
              <label className="text-xs font-black uppercase tracking-wider text-artisan-navy flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-artisan-rani text-white inline-flex items-center justify-center text-[10px]">
                  2
                </span>
                <Ruler className="w-3.5 h-3.5 text-artisan-terracotta" />
                <span>Size, Seater & Exact Dimensions</span>
              </label>

              <div className="flex flex-wrap gap-2">
                {activeProductConfig.sizePresets.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      selectedSize === sz
                        ? 'bg-black text-white border-black shadow-2xs'
                        : 'bg-white text-artisan-navy border-artisan-sand hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Custom Measurements / Layout Details
                  </label>
                  <input
                    type="text"
                    placeholder={activeProductConfig.measurementHint}
                    value={exactMeasurements}
                    onChange={(e) => setExactMeasurements(e.target.value)}
                    className="w-full bg-artisan-cream/60 border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Quantity / Pieces
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full bg-artisan-cream/60 border border-artisan-sand rounded-xl px-3 py-2 text-xs font-bold text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Fabric & Color Palette */}
            <div className="space-y-3 pt-2 border-t border-artisan-sand/60">
              <label className="text-xs font-black uppercase tracking-wider text-artisan-navy flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-artisan-rani text-white inline-flex items-center justify-center text-[10px]">
                  3
                </span>
                <Palette className="w-3.5 h-3.5 text-artisan-terracotta" />
                <span>Fabric & Color Mood</span>
              </label>

              <div className="flex flex-wrap gap-2">
                {FABRICS.map((fab) => (
                  <button
                    key={fab}
                    type="button"
                    onClick={() => setSelectedFabric(fab)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      selectedFabric === fab
                        ? 'bg-artisan-rani text-white border-artisan-rani shadow-2xs'
                        : 'bg-white text-artisan-navy border-artisan-sand hover:bg-artisan-sand/40'
                    }`}
                  >
                    {fab}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {COLOR_SWATCHES.map((swatch) => {
                  const active = selectedColor === swatch.name;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(swatch.name)}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-full border text-xs font-semibold transition ${
                        active
                          ? 'border-artisan-navy bg-artisan-sand/60 ring-1 ring-artisan-navy'
                          : 'border-artisan-sand bg-white hover:bg-artisan-cream'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0 flex items-center justify-center"
                        style={{ background: swatch.hex }}
                      >
                        {active && <Check className="w-2.5 h-2.5 text-white drop-shadow" />}
                      </span>
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Craft Techniques & Design Elements */}
            <div className="space-y-3 pt-2 border-t border-artisan-sand/60">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-wider text-artisan-navy flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-artisan-rani text-white inline-flex items-center justify-center text-[10px]">
                    4
                  </span>
                  <Scissors className="w-3.5 h-3.5 text-artisan-terracotta" />
                  <span>Select Craft & Edge Details</span>
                </label>
                <span className="text-[11px] text-slate-500 font-medium">Select one or more</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {CRAFT_STYLES.map((craft) => {
                  const active = selectedCrafts.includes(craft);
                  return (
                    <button
                      key={craft}
                      type="button"
                      onClick={() => toggleCraft(craft)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
                        active
                          ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                          : 'bg-white text-artisan-navy border-artisan-sand hover:border-emerald-600'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" />}
                      <span>{craft}</span>
                    </button>
                  );
                })}
              </div>

              {/* Monogram / Initials */}
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Name / Initials / Date to Embroider (Optional — Free!)
                </label>
                <input
                  type="text"
                  maxLength={35}
                  placeholder="e.g. A & R • Est. 2026 or Family Name"
                  value={monogramText}
                  onChange={(e) => setMonogramText(e.target.value)}
                  className="w-full bg-artisan-cream/60 border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                />
              </div>
            </div>

            {/* Step 5: Tell Us Your Actual Needs & Vision */}
            <div className="space-y-3 pt-2 border-t border-artisan-sand/60">
              <label className="text-xs font-black uppercase tracking-wider text-artisan-navy flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-artisan-rani text-white inline-flex items-center justify-center text-[10px]">
                  5
                </span>
                <span>Tell Us Your Actual Needs & Design Ideas *</span>
              </label>

              <textarea
                rows={3}
                placeholder="Describe what you have in mind — e.g. 'My living room has sage green curtains and a wooden sofa. I want washable pet-friendly covers with raw mango pompoms and floral corners, plus 2 matching bolster covers...'"
                value={needsDescription}
                onChange={(e) => setNeedsDescription(e.target.value)}
                className="w-full bg-artisan-cream/60 border border-artisan-sand rounded-2xl p-3 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani leading-relaxed"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Name (e.g. Ananya)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-artisan-cream/60 border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp / Mobile Number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-artisan-cream/60 border border-artisan-sand rounded-xl px-3 py-2 text-xs text-artisan-navy focus:outline-none focus:ring-1 focus:ring-artisan-rani"
                />
              </div>

              {formError && (
                <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-xl">
                  {formError}
                </p>
              )}
            </div>
          </motion.form>

          {/* Right Column: Live Stitched Design Brief Preview & Actions */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-artisan-sand shadow-lg">
              <div className="stitch-border-warm p-4 sm:p-5 bg-artisan-cream/60 space-y-4">
                {/* Preview Card Header */}
                <div className="flex items-center justify-between gap-3 border-b border-artisan-sand pb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-sm border border-white"
                      style={{ background: activeSwatch.hex }}
                    >
                      <span>{activeProductConfig.icon}</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-artisan-terracotta">
                        Live Custom Design Brief
                      </p>
                      <h3 className="font-serif font-black text-lg text-artisan-navy leading-tight">
                        {productType}
                      </h3>
                    </div>
                  </div>
                  <span className="bg-white border border-artisan-sand px-2.5 py-1 rounded-full text-[11px] font-black text-artisan-navy">
                    Qty: {quantity || '1'}
                  </span>
                </div>

                {/* Selected Specs Summary */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 font-semibold">Size / Fit:</span>
                    <span className="font-bold text-artisan-navy text-right">{selectedSize}</span>
                  </div>
                  {exactMeasurements.trim() && (
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500 font-semibold shrink-0">Measurements:</span>
                      <span className="font-bold text-artisan-navy text-right">
                        {exactMeasurements}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 font-semibold">Fabric:</span>
                    <span className="font-bold text-artisan-navy text-right">{selectedFabric}</span>
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-slate-500 font-semibold">Color Mood:</span>
                    <span className="inline-flex items-center gap-1.5 font-bold text-artisan-navy">
                      <span
                        className="w-3 h-3 rounded-full border border-black/20"
                        style={{ background: activeSwatch.hex }}
                      />
                      <span>{selectedColor}</span>
                    </span>
                  </div>
                </div>

                {/* Craft Chips */}
                <div className="pt-2 border-t border-artisan-sand/70">
                  <p className="text-[11px] text-slate-500 font-semibold mb-1.5">
                    Selected Embroidery & Finishes:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCrafts.length > 0 ? (
                      selectedCrafts.map((c) => (
                        <span
                          key={c}
                          className="bg-white border border-artisan-sand px-2 py-0.5 rounded-md text-[10px] font-bold text-artisan-navy"
                        >
                          ✦ {c}
                        </span>
                      ))
                    ) : (
                      <span className="text-[11px] text-slate-400 italic">
                        No craft style selected yet
                      </span>
                    )}
                  </div>
                </div>

                {/* Monogram Preview */}
                {monogramText.trim() && (
                  <div className="bg-white rounded-xl p-3 border border-dashed border-artisan-rani/50 text-center">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                      Embroidery Monogram Preview
                    </p>
                    <p className="font-handwriting text-2xl font-bold text-artisan-rani mt-0.5">
                      {monogramText}
                    </p>
                  </div>
                )}

                {/* Customer Needs Quote */}
                {needsDescription.trim() && (
                  <div className="bg-white/90 rounded-xl p-3 border border-artisan-sand text-xs text-slate-700 italic leading-relaxed">
                    "{needsDescription.trim()}"
                  </div>
                )}

                {/* Confirmation Banner if Saved */}
                {submittedRefId && (
                  <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Design Brief Saved! Ref: {submittedRefId}</span>
                    </div>
                    <p className="text-[11px] text-emerald-700">
                      Click WhatsApp below to send this brief & attach photos of your sofa, bed, or room colors for an instant quote.
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-5 rounded-full font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Send Custom Design on WhatsApp</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleSaveBrief(e)}
                      className="flex items-center justify-center gap-1.5 bg-artisan-navy hover:bg-slate-800 text-white py-2.5 px-4 rounded-full font-bold text-xs transition shadow-2xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Save Brief</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="flex items-center justify-center gap-1.5 bg-white hover:bg-artisan-sand/60 text-artisan-navy border border-artisan-sand py-2.5 px-4 rounded-full font-bold text-xs transition"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Specs</span>
                        </>
                      )}
                    </button>
                  </div>

                  {submittedRefId && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full text-[11px] text-slate-500 hover:text-artisan-rani flex items-center justify-center gap-1 pt-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Start another custom design</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Turnaround Footer Note */}
              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 px-1">
                <span>⏱️ Custom stitching: 5–7 days</span>
                <span>📸 Share room photos on WhatsApp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
