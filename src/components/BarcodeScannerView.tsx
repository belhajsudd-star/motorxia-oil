import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, Search, Square, AlertCircle } from 'lucide-react';
import { COPY, Language, PRODUCTS, Product } from '../data/motorxiaData';

interface BarcodeScannerViewProps {
  lang: Language;
  onProductFound: (product: Product) => void;
  onRequestMissing: (missingCode: string) => void;
}

export const BarcodeScannerView: React.FC<BarcodeScannerViewProps> = ({
  lang,
  onProductFound,
  onRequestMissing,
}) => {
  const t = COPY[lang];
  const [manualCode, setManualCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [notFoundCode, setNotFoundCode] = useState<string | null>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const readerId = 'motorxia-qr-reader';

  const stopCamera = async () => {
    if (scannerRef.current) {
      try {
        if (scannerRef.current.isScanning) {
          await scannerRef.current.stop();
        }
        scannerRef.current.clear();
      } catch {
        // Ignore cleanup race conditions
      }
      scannerRef.current = null;
    }
    setIsScanning(false);
  };

  useEffect(() => {
    return () => {
      void stopCamera();
    };
  }, []);

  const lookupBarcode = (rawCode: string) => {
    const cleaned = rawCode.trim();
    if (!cleaned) return;
    const match = PRODUCTS.find((p) => p.barcode === cleaned);
    if (match) {
      setNotFoundCode(null);
      onProductFound(match);
    } else {
      setNotFoundCode(cleaned);
    }
  };

  const startCamera = async () => {
    setCameraError(false);
    setNotFoundCode(null);

    try {
      await stopCamera();
      const instance = new Html5Qrcode(readerId);
      scannerRef.current = instance;
      setIsScanning(true);

      await instance.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 150 } },
        async (decodedText) => {
          await stopCamera();
          lookupBarcode(decodedText);
        },
        () => {
          // Ignore per-frame decode misses
        }
      );
    } catch {
      setIsScanning(false);
      setCameraError(true);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    lookupBarcode(manualCode);
  };

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#FF6B00] tracking-wide mb-1">
            {t.scannerKicker}
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A0A0A]">
            {t.scannerTitle}
          </h1>
          <p className="text-zinc-600 mt-2 max-w-2xl">{t.scannerDesc}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Camera Scanner Box */}
          <div className="lg:col-span-7 bg-[#0A0A0A] text-white border-2 border-[#FF6B00] rounded-xl p-5 md:p-6">
            <div className="relative bg-[#141414] border border-dashed border-[#FF6B00]/50 rounded-lg min-h-[280px] flex items-center justify-center overflow-hidden">
              <div id={readerId} className="w-full" />
              {!isScanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                  <Camera className="w-10 h-10 text-[#FF6B00] mb-3" />
                  <p className="text-sm text-zinc-300 max-w-sm">
                    {cameraError ? t.cameraError : t.cameraIdle}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 mt-5">
              {!isScanning ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#FF6B00] hover:bg-[#e55e00] text-white font-semibold text-sm cursor-pointer transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  <span>{t.startCamera}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void stopCamera()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#E31E24] hover:bg-[#c8191f] text-white font-semibold text-sm cursor-pointer transition-colors"
                >
                  <Square className="w-4 h-4" />
                  <span>{t.stopCamera}</span>
                </button>
              )}
            </div>
          </div>

          {/* Manual Entry & Fallback */}
          <div className="lg:col-span-5 bg-white border border-[#FF6B00] rounded-xl p-5 md:p-6 space-y-5">
            <h2 className="text-2xl font-extrabold text-[#0A0A0A]">{t.manualTitle}</h2>

            <form onSubmit={handleManualSubmit} className="space-y-3">
              <label htmlFor="manualBarcodeInput" className="block text-sm font-semibold text-zinc-800">
                {t.barcodeLabel}
              </label>
              <div className="flex gap-2">
                <input
                  id="manualBarcodeInput"
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder={t.manualPlaceholder}
                  className="flex-1 min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-white text-[#0A0A0A] font-mono-num focus:outline-none focus:border-[#FF6B00]"
                  required
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#FF6B00] hover:bg-[#e55e00] text-white font-semibold text-sm cursor-pointer shrink-0 transition-colors"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.searchCodeBtn}</span>
                </button>
              </div>
            </form>

            {notFoundCode && (
              <div
                role="alert"
                className="p-4 rounded-lg border border-[#E31E24] bg-red-50 text-red-900 space-y-2.5"
              >
                <div className="flex items-center gap-2 font-bold">
                  <AlertCircle className="w-4 h-4 text-[#E31E24] shrink-0" />
                  <span>{t.notFoundTitle}</span>
                </div>
                <p className="text-sm">
                  {t.notFoundHint}{' '}
                  <span className="font-mono-num font-semibold">({notFoundCode})</span>
                </p>
                <button
                  type="button"
                  onClick={() => onRequestMissing(notFoundCode)}
                  className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-lg bg-[#E31E24] hover:bg-[#c8191f] text-white font-semibold text-sm cursor-pointer transition-colors"
                >
                  {t.btnRequest}
                </button>
              </div>
            )}

            <div className="pt-2 border-t border-zinc-200">
              <p className="text-xs font-semibold text-zinc-500 mb-2.5">{t.quickTests}</p>
              <div className="grid gap-2">
                {PRODUCTS.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setManualCode(p.barcode);
                      lookupBarcode(p.barcode);
                    }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-zinc-200 hover:border-[#FF6B00] bg-zinc-50 text-sm cursor-pointer transition-colors"
                  >
                    <span className="font-semibold text-[#0A0A0A]">{p.name}</span>
                    <span className="font-mono-num text-xs text-[#FF6B00] font-semibold">
                      {p.barcode}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
