/* WHATSAPP DA PONTO 40: o número fica só aqui, para todas as páginas.
   Só dígitos, com 55 + DDD. Escolhido pelo dono em 14/12/2026.
   Se trocar, rode também impressos/gerar-qr.py e docs/montar-publicacao.py. */
const NUMERO_WHATSAPP = "5519974158248";

(function () {
  const ok = /^55\d{10,11}$/.test(NUMERO_WHATSAPP);
  const link = t => "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(t);
  const aviso = () => alert("RASCUNHO: o número do WhatsApp da Ponto 40 ainda não foi colocado no site (arquivo js/whatsapp.js).");

  // Abre o WhatsApp com o texto pronto (usado pelos formulários).
  window.abrirWhatsApp = function (texto) {
    if (!ok) { aviso(); return; }
    window.open(link(texto), "_blank", "noopener");
  };

  function prepara() {
    document.querySelectorAll("[data-zap]").forEach(a => {
      const msg = a.getAttribute("data-msg") || "Olá! Vim pelo site e quero um orçamento de limpeza.";
      if (ok) { a.href = link(msg); a.target = "_blank"; a.rel = "noopener"; }
      else { a.href = "#"; a.addEventListener("click", e => { e.preventDefault(); aviso(); }); }
    });
    // Onde a página mostra o número escrito (folheto, PDF): <span data-zap-numero></span>
    document.querySelectorAll("[data-zap-numero]").forEach(el => {
      if (ok) {
        const n = NUMERO_WHATSAPP.slice(2);
        el.textContent = "(" + n.slice(0, 2) + ") " + n.slice(2, n.length - 4) + "-" + n.slice(-4);
      } else {
        el.textContent = "[FALTA O NÚMERO DO WHATSAPP]";
        el.style.cssText = "background:#c1121f;color:#fff;padding:0 6px;border-radius:4px";
      }
    });
    if (!ok) {
      const faixa = document.createElement("div");
      faixa.className = "faixa-rascunho";
      faixa.textContent = "⚠ RASCUNHO – falta o número do WhatsApp (js/whatsapp.js). Não publicar assim.";
      faixa.setAttribute("style", "position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#c1121f;color:#fff;font:700 15px/1.3 system-ui,sans-serif;text-align:center;padding:10px 64px");
      document.body.appendChild(faixa);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", prepara);
  else prepara();
})();
