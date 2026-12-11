/* İNFAZCI — çerez onayı ve ziyaretçi ölçümü (Google Analytics 4)
   Ölçüm kodu YALNIZCA ziyaretçi "Kabul et" derse yüklenir (KVKK). Tercih tarayıcıda saklanır. */
(function () {
  var GA_ID = 'G-TBHT9RR8QH';
  var ANAHTAR = 'infazci_cerez_tercihi';

  function tercihOku() { try { return localStorage.getItem(ANAHTAR); } catch (e) { return null; } }
  function tercihYaz(v) { try { localStorage.setItem(ANAHTAR, v); } catch (e) {} }

  var gaYuklendi = false;
  function gaYukle() {
    if (gaYuklendi || !/^G-[A-Z0-9]+$/.test(GA_ID) || GA_ID === 'G-XXXXXXXXXX') return;
    gaYuklendi = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  function seritKaldir() { var e = document.getElementById('infazciCerezSerit'); if (e) e.remove(); }

  function seritGoster() {
    if (document.getElementById('infazciCerezSerit')) return;
    var d = document.createElement('div');
    d.id = 'infazciCerezSerit';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Çerez tercihi');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:760px;margin:0 auto;' +
      'background:#0f172a;color:#f1f5f9;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.35);' +
      'padding:14px 16px;font:14px/1.5 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;' +
      'display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;';
    d.innerHTML =
      '<div style="flex:1 1 320px;">Sitemizi geliştirmek için ziyaret istatistiklerini (Google Analytics) kullanmak istiyoruz. ' +
      'Hesaplamaya girdiğiniz bilgiler ölçülmez ve kimseye gönderilmez. ' +
      '<a href="/cerez-politikasi.html" style="color:#fbbf24;text-decoration:underline;">Çerez Politikası</a></div>' +
      '<div style="display:flex;gap:8px;flex:0 0 auto;">' +
      '<button type="button" id="infazciCerezRed" style="background:transparent;color:#e2e8f0;border:1px solid #64748b;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer;">Reddet</button>' +
      '<button type="button" id="infazciCerezKabul" style="background:#fbbf24;color:#0f172a;border:0;border-radius:8px;padding:8px 14px;font-weight:800;cursor:pointer;">Kabul et</button>' +
      '</div>';
    document.body.appendChild(d);
    document.getElementById('infazciCerezKabul').onclick = function () { tercihYaz('kabul'); seritKaldir(); gaYukle(); };
    document.getElementById('infazciCerezRed').onclick = function () { tercihYaz('red'); seritKaldir(); };
  }

  // Çerez Politikası sayfasındaki "tercihimi değiştir" bağlantısı için
  window.infazciCerezTercihiDegistir = function () { seritGoster(); };

  function basla() {
    var t = tercihOku();
    if (t === 'kabul') gaYukle();
    else if (t !== 'red') seritGoster();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla);
  else basla();
})();
