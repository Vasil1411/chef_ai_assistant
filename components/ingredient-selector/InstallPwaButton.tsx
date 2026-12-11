"use client";

import React, { useState, useEffect } from "react";
import { Download, Share, PlusSquare, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallPwaButton() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(true);
  const [showIosGuide, setShowIosGuide] = useState(false);

  useEffect(() => {
    // Проверяваме дали вече не е отворено като инсталирано приложение (без адресна лента)
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;

    setIsInstalled(standalone);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault(); // Спира автоматичния банер, за да се пуска само с бутона
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  if (isInstalled) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      // На iPhone (Safari) показваме кратка инструкция за бутона Share
      setShowIosGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className="h-10 px-2.5 bg-[#FCEADB] hover:bg-[#f9dec5] rounded-[14px] border border-[#E85D04]/30 flex items-center gap-1.5 text-[#9B370D] text-xs font-bold transition cursor-pointer"
        title="Добави на началния екран"
      >
        <Download className="w-4 h-4" />
        <span className="hidden xs:inline">Инсталирай</span>
      </button>

      {showIosGuide && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-[360px] bg-[#FAF9F6] rounded-3xl p-5 border border-[#E8E1D8] shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[#27221D] font-bold text-base">
                Инсталирай CHEF на телефона
              </span>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                className="w-8 h-8 rounded-full bg-white border border-[#E8E1D8] flex items-center justify-center text-[#675F56] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 text-sm text-[#27221D]">
              <div className="flex items-center gap-2.5 bg-white p-3 rounded-2xl border border-[#E8E1D8]">
                <Share className="w-5 h-5 text-[#E85D04] shrink-0" />
                <span>
                  1. Натисни бутона <strong>Споделяне</strong> долу в браузъра
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-white p-3 rounded-2xl border border-[#E8E1D8]">
                <PlusSquare className="w-5 h-5 text-[#E85D04] shrink-0" />
                <span>
                  2. Избери <strong>Добави към Начален екран</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}