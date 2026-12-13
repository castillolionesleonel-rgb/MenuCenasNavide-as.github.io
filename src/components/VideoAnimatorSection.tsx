import React, { useState } from 'react';
import { Download, Film, Loader2, Upload } from 'lucide-react';
import { MENU_DISHES } from '../data/menuData';

type AspectRatio = '16:9' | '9:16';

const SAMPLE_IDS = ['pavo-horneado-tocino', 'lomo-adobado', 'lasana', 'ensalada-manzana'];
const SAMPLE_PHOTOS = MENU_DISHES.filter((d) => SAMPLE_IDS.includes(d.id) && Boolean(d.image));

export const VideoAnimatorSection: React.FC = () => {
  const [selectedPreview, setSelectedPreview] = useState<string>(
    SAMPLE_PHOTOS[0]?.image || ''
  );
  const [selectedBase64, setSelectedBase64] = useState<string | null>(null);
  const [selectedMimeType, setSelectedMimeType] = useState<string>('image/jpeg');
  const [selectedSourceLabel, setSelectedSourceLabel] = useState<string>(
    SAMPLE_PHOTOS[0]?.name || 'Foto del menú'
  );
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [prompt, setPrompt] = useState<string>(
    'Cinematic slow push-in over the festive gourmet dish with warm golden candlelight reflections and gentle rising steam.'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    setVideoUrl(null);

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx === -1) return;
      const base64 = result.slice(commaIdx + 1);
      setSelectedPreview(result);
      setSelectedBase64(base64);
      setSelectedMimeType(file.type || 'image/jpeg');
      setSelectedSourceLabel(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectMenuDishPhoto = (imagePath: string, dishName: string) => {
    setErrorMessage(null);
    setVideoUrl(null);
    setSelectedPreview(imagePath);
    setSelectedBase64(null);
    setSelectedMimeType('image/jpeg');
    setSelectedSourceLabel(dishName);
  };

  const resolveBase64ForRequest = async (): Promise<{
    base64: string;
    mimeType: string;
  }> => {
    if (selectedBase64) {
      return { base64: selectedBase64, mimeType: selectedMimeType };
    }
    const response = await fetch(selectedPreview);
    if (!response.ok) {
      throw new Error('No se pudo cargar la imagen seleccionada.');
    }
    const blob = await response.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Error leyendo la imagen.'));
      reader.readAsDataURL(blob);
    });
    const commaIdx = dataUrl.indexOf(',');
    return {
      base64: commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl,
      mimeType: blob.type || 'image/jpeg',
    };
  };

  const handleGenerateVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPreview) {
      setErrorMessage('Por favor sube o selecciona una fotografía primero.');
      return;
    }

    setIsGenerating(true);
    setErrorMessage(null);
    setVideoUrl(null);

    try {
      const { base64, mimeType } = await resolveBase64ForRequest();
      const res = await fetch('/api/animate-dish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64,
          mimeType,
          aspectRatio,
          prompt: prompt.trim(),
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'La generación de video en vivo solo está disponible cuando se ejecuta el servidor Node; el menú 3D, sus videos y pedidos funcionan normalmente.'
        );
      }
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || 'Error al generar el video culinario.');
      }
      setVideoUrl(payload.videoDataUrl);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'No se pudo completar la animación de video.';
      setErrorMessage(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section
      id="animar-video"
      aria-labelledby="animar-video-heading"
      className="py-12 sm:py-16 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#D4AF37]/45 bg-[#FAF7F0]/95 p-6 shadow-2xl backdrop-blur-md sm:p-10">
          <div className="border-b border-[#C49A45]/30 pb-6">
          <p className="text-xs font-medium tracking-[0.16em] text-[#8B1E24]">
            PRESENTACIÓN AUDIOVISUAL · FORMATO 16:9 Y 9:16
          </p>
          <h2
            id="animar-video-heading"
            className="mt-2 font-display text-3xl font-semibold text-[#1C1917] text-balance sm:text-4xl"
          >
            Animar Fotografía de Platillo a Video
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
            Sube la foto de tu platillo o elige una imagen de la carta para transformarla en un clip promocional festivo en formato horizontal (16:9) o vertical (9:16).
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <form
            onSubmit={handleGenerateVideo}
            className="lg:col-span-6 space-y-5 rounded-2xl border border-[#C49A45]/30 bg-white p-6 shadow-xs"
          >
            <div>
              <p className="block text-xs font-semibold text-[#0E2A1F]">
                1. Sube una fotografía propia o elige de la carta
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <label
                  htmlFor="dish-photo-upload"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#C49A45]/50 bg-[#FAF7F0] px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#8B1E24] hover:bg-[#EFE9DA] min-h-[42px]"
                >
                  <Upload className="h-4 w-4 text-[#8B1E24]" aria-hidden="true" />
                  <span>Subir Foto</span>
                </label>
                <input
                  id="dish-photo-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <span className="text-xs text-[#57534E] truncate max-w-[240px]">
                  Activa: {selectedSourceLabel}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {SAMPLE_PHOTOS.map((dish) => {
                  const isActive = selectedPreview === dish.image && !selectedBase64;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => handleSelectMenuDishPhoto(dish.image!, dish.name)}
                      aria-label={`Usar foto de ${dish.name}`}
                      aria-pressed={isActive}
                      className={`overflow-hidden rounded-lg border-2 transition-all ${
                        isActive
                          ? 'border-[#8B1E24] shadow-sm'
                          : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#0E2A1F]">
                2. Formato de salida del video
              </p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAspectRatio('16:9')}
                  aria-pressed={aspectRatio === '16:9'}
                  className={`rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors min-h-[42px] ${
                    aspectRatio === '16:9'
                      ? 'border-[#0E2A1F] bg-[#0E2A1F] text-[#FAF7F0]'
                      : 'border-[#C49A45]/35 bg-[#FAF7F0] text-[#1C1917]'
                  }`}
                >
                  16:9 · Horizontal (Pantalla)
                </button>
                <button
                  type="button"
                  onClick={() => setAspectRatio('9:16')}
                  aria-pressed={aspectRatio === '9:16'}
                  className={`rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors min-h-[42px] ${
                    aspectRatio === '9:16'
                      ? 'border-[#0E2A1F] bg-[#0E2A1F] text-[#FAF7F0]'
                      : 'border-[#C49A45]/35 bg-[#FAF7F0] text-[#1C1917]'
                  }`}
                >
                  9:16 · Vertical (Historias / Reels)
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="video-motion-prompt"
                className="block text-xs font-semibold text-[#0E2A1F]"
              >
                3. Dirección de movimiento y ambiente
              </label>
              <textarea
                id="video-motion-prompt"
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#C49A45]/40 bg-[#FAF7F0] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#8B1E24] focus:outline-none"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="rounded-lg border border-[#8B1E24]/40 bg-[#8B1E24]/10 p-3 text-xs leading-relaxed text-[#7F1D1D]"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isGenerating}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B1E24] px-5 py-3 text-sm font-semibold text-[#FAF7F0] shadow-sm transition-colors hover:bg-[#A3242B] disabled:cursor-not-allowed disabled:opacity-65 min-h-[44px]"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Generando video ({aspectRatio})...</span>
                </>
              ) : (
                <>
                  <Film className="h-4 w-4" aria-hidden="true" />
                  <span>Generar Video del Platillo</span>
                </>
              )}
            </button>
          </form>

          <div className="lg:col-span-6 rounded-2xl border border-[#C49A45]/35 bg-[#0E2A1F] p-6 text-[#FAF7F0] shadow-md">
            <div className="flex items-center justify-between text-xs text-[#E5C67B] mb-3">
              <span>{videoUrl ? 'Video Generado' : 'Vista Previa de Imagen Base'}</span>
              <span className="font-mono">{aspectRatio}</span>
            </div>

            <div
              className={`mx-auto overflow-hidden rounded-xl border border-[#C49A45]/35 bg-[#0A1F17] ${
                aspectRatio === '9:16' ? 'max-w-[280px] aspect-[9/16]' : 'w-full aspect-video'
              }`}
            >
              {videoUrl ? (
                <video
                  src={videoUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={selectedPreview}
                  alt={selectedSourceLabel}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {videoUrl && (
              <div className="mt-4 flex justify-end">
                <a
                  href={videoUrl}
                  download={`platillo-festivo-${aspectRatio.replace(':', 'x')}.mp4`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C49A45]/50 bg-[#15392B] px-4 py-2 text-xs font-semibold text-[#FAF7F0] hover:border-[#E5C67B]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Descargar Video</span>
                </a>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
