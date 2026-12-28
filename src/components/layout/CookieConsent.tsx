"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { Cookie, ShieldCheck, X, Settings2 } from "lucide-react";

export default function CookieConsent() {
  const { cookiePrefs, saveCookiePrefs } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [tempPrefs, setTempPrefs] = useState({
    analytics: cookiePrefs.analytics,
    marketing: cookiePrefs.marketing,
    customization: cookiePrefs.customization,
  });

  if (cookiePrefs.hasConsented && !modalOpen) return null;

  const handleAcceptAll = () => {
    saveCookiePrefs({
      analytics: true,
      marketing: true,
      customization: true,
    });
    setModalOpen(false);
  };

  const handleRejectNonEssential = () => {
    saveCookiePrefs({
      analytics: false,
      marketing: false,
      customization: false,
    });
    setModalOpen(false);
  };

  const handleSaveCustom = () => {
    saveCookiePrefs(tempPrefs);
    setModalOpen(false);
  };

  return (
    <>
      {/* Floating Bottom Banner */}
      {!cookiePrefs.hasConsented && (
        <div className="fixed bottom-0 inset-x-0 z-40 p-4 bg-[#140205]/95 text-[#FAF7F2] border-t border-[#D4AF37]/30 backdrop-blur-md shadow-2xl">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Cookie className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <div className="text-xs font-light text-[#FAF7F2]/80 leading-relaxed max-w-3xl">
                <p>
                  <strong className="text-[#FAF7F2] font-medium font-serif-luxury text-sm">Privilege of Privacy: </strong>
                  We utilize cookies and refined telemetry to tailor bespoke shade recommendations, preserve your vanity bag contents, and guarantee security.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0 text-xs">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="px-4 py-2 rounded-full border border-[#D4AF37]/40 text-[#FAF7F2]/80 hover:text-white hover:border-[#D4AF37] transition-colors flex items-center gap-1.5"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>Preferences</span>
              </button>

              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="px-4 py-2 rounded-full bg-black/40 border border-white/20 text-[#FAF7F2] hover:bg-black/60 transition-colors"
              >
                Essential Only
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#A58421] text-[#1A0206] font-semibold hover:brightness-110 shadow-md transition-all"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preferences Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="min-h-full flex items-center justify-center p-4">
            <div className="relative bg-[#FAF7F2] rounded-2xl max-w-lg w-full p-6 text-[#181414] shadow-2xl border border-[#D4AF37]/40">
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#4A0E17]" />
                  <h3 className="font-serif-luxury text-lg font-normal">Privacy &amp; Cookie Preferences</h3>
                </div>
                <button type="button" onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-black">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 space-y-4 text-xs">
                {/* Essential */}
                <div className="p-3 rounded-xl bg-white border border-gray-200 flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">Strictly Essential Cookies</h4>
                    <p className="text-gray-500 font-light mt-0.5">
                      Required for session continuity, bag storage, and checkout boundaries. Cannot be switched off.
                    </p>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-gray-100 rounded text-gray-500">
                    Always Active
                  </span>
                </div>

                {/* Analytics */}
                <div className="p-3 rounded-xl bg-white border border-gray-200 flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">Telemetry &amp; Performance</h4>
                    <p className="text-gray-500 font-light mt-0.5">
                      Aggregated metrics on frame animation loading and page transition speed.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={tempPrefs.analytics}
                    onChange={(e) => setTempPrefs({ ...tempPrefs, analytics: e.target.checked })}
                    className="w-4 h-4 accent-[#4A0E17] rounded cursor-pointer mt-1"
                  />
                </div>

                {/* Marketing */}
                <div className="p-3 rounded-xl bg-white border border-gray-200 flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">Bespoke Curation &amp; Advertising</h4>
                    <p className="text-gray-500 font-light mt-0.5">
                      Permits customized newsletter invitations and personalized beauty recommendations.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={tempPrefs.marketing}
                    onChange={(e) => setTempPrefs({ ...tempPrefs, marketing: e.target.checked })}
                    className="w-4 h-4 accent-[#4A0E17] rounded cursor-pointer mt-1"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-gray-300 text-xs text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="px-5 py-2 rounded-full bg-[#4A0E17] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-[#6E1B27]"
                >
                  Save Selection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
