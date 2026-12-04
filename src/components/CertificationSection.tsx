import {Award, ImagePlus} from 'lucide-react';
import {type ChangeEvent, useState} from 'react';

export function CertificationSection() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleCertificatePreview = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="certifications"
      className="bg-[#F2EBDD] text-[#292D29] py-20 sm:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#245747]">
              06 · Certification
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#173D32] text-balance">
              Verified Training in Modern Web Development
            </h2>

            <div className="mt-8 pt-6 border-t border-[#173D32]/15 space-y-3">
              <p className="text-xs tracking-[0.14em] uppercase text-[#245747]">Institution</p>
              <h3 className="font-serif text-2xl text-[#173D32]">Haris &amp; Co Academy</h3>
              <p className="text-base font-medium text-[#292D29]">
                Web Development Certification
              </p>
              <p className="text-sm text-[#292D29]/75 leading-relaxed pt-2">
                Foundational and practical training covering responsive website design, front-end
                development principles, and modern digital product implementation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#F7F2E8] border border-[#173D32]/15 p-4 sm:p-6 rounded-sm">
              {previewUrl ? (
                <div className="space-y-4">
                  <div className="aspect-[16/11] w-full overflow-hidden rounded-sm border border-[#173D32]/15 bg-white">
                    <img
                      src={previewUrl}
                      alt="Haris & Co Academy Web Development Certification"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#292D29]/70">
                    <span>Haris &amp; Co Academy — Web Development Certification</span>
                    <button
                      type="button"
                      onClick={() => setPreviewUrl(null)}
                      className="text-[#173D32] underline hover:text-[#245747] cursor-pointer"
                    >
                      Restore Placeholder Frame
                    </button>
                  </div>
                </div>
              ) : (
                <div className="aspect-[16/11] w-full border border-dashed border-[#173D32]/30 bg-[#F2EBDD] rounded-sm p-6 sm:p-10 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 rounded-sm bg-[#173D32] text-[#D6C8A9] flex items-center justify-center mb-5">
                    <Award className="w-6 h-6" />
                  </div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#245747]">
                    Certificate Image Placeholder
                  </p>
                  <p className="mt-2 font-serif text-xl sm:text-2xl text-[#173D32]">
                    Haris &amp; Co Academy
                  </p>
                  <p className="mt-1 text-sm text-[#292D29]/80">
                    Web Development Certification — Jaisal Favas
                  </p>
                  <label className="mt-6 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#173D32] border border-[#173D32]/25 rounded-sm hover:bg-[#173D32] hover:text-[#F2EBDD] transition-colors cursor-pointer">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Preview Certificate Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCertificatePreview}
                      className="sr-only"
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
