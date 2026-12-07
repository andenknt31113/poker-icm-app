// ===== 利用規約・プライバシーポリシーモーダル =====
// guide.ts (❓ガイド・footer) と paywall.ts (課金画面下部リンク) の両方から開くため、
// 循環 import を避けて独立モジュールに分離している。
import { t, getLang, type Lang } from "./i18n.js";
import { LEGAL_CONTENT_HTML } from "./legalContent.js";

let legalModalEl: HTMLDivElement | null = null;
let legalModalLang: Lang | null = null;
let keydownBound = false;

function ensureLegalModal(): HTMLDivElement {
  const lang = getLang();
  if (legalModalEl && legalModalEl.isConnected && legalModalLang === lang) return legalModalEl;
  legalModalEl?.remove();
  legalModalLang = lang;
  const modal = document.createElement("div");
  modal.id = "legal-modal";
  modal.className = "guide-modal legal-modal hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "legal-modal-title");
  const enHeaderHtml =
    lang === "en"
      ? `
        <div class="legal-en-summary">
          <h4>${t("legal.enSummary.title")}</h4>
          ${t("legal.enSummary.body.html")}
        </div>
        <p class="legal-en-note"><strong>${t("legal.enOnlyNote")}</strong></p>`
      : "";
  modal.innerHTML = `
    <div class="guide-modal-content">
      <div class="guide-modal-header">
        <h3 id="legal-modal-title">${t("legal.title")}</h3>
        <button type="button" class="guide-modal-close" id="legal-modal-close" aria-label="${t("guide.close.aria")}">✕</button>
      </div>
      <div class="guide-modal-body legal-modal-body">
        ${enHeaderHtml}
        ${LEGAL_CONTENT_HTML}
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelector("#legal-modal-close")?.addEventListener("click", closeLegalModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLegalModal();
  });
  if (!keydownBound) {
    keydownBound = true;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLegalModal();
    });
  }
  legalModalEl = modal;
  return modal;
}

export function openLegalModal(): void {
  ensureLegalModal().classList.remove("hidden");
}

export function closeLegalModal(): void {
  legalModalEl?.classList.add("hidden");
}
