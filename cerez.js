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
    d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:6px;z-index:99999;' +
      'width:max-content;max-width:calc(100% - 16px);box-sizing:border-box;' +
      'background:#ffffff;color:#64748b;border:1px solid #e2e8f0;border-radius:7px;box-shadow:0 1px 4px rgba(0,0,0,.08);' +
      'padding:3px 4px 3px 8px;font:11px/1.3 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;' +
      'display:flex;flex-wrap:nowrap;gap:6px;align-items:center;justify-content:center;';
    var btn = 'background:transparent;color:#475569;border:1px solid #cbd5e1;border-radius:5px;padding:2px 7px;min-height:24px;font:inherit;cursor:pointer;';
    d.innerHTML =
      '<a href="/cerez-politikasi.html" style="color:#475569;text-decoration:underline;">Çerez</a>' +
      '<span style="display:flex;gap:4px;">' +
      '<button type="button" id="infazciCerezRed" style="' + btn + '">Reddet</button>' +
      '<button type="button" id="infazciCerezKabul" style="' + btn + 'background:#f1f5f9;color:#334155;">Kabul</button>' +
      '</span>';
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

/* İNFAZCI — site içi ölçüm olayları (2026-12-14). Yalnız çerez onayı verenlerde gönderilir.
   Hesaplamaya girilen hiçbir bilgi (suç, ceza, tarih) gönderilmez; sadece "hesap yapıldı" ve
   site içinde hangi sayfadan hangi sayfaya geçildiği sayılır. */
(function () {
  function olay(ad, p) { try { if (typeof window.gtag === 'function') window.gtag('event', ad, p || {}); } catch (e) {} }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  function hesapIzle() {
    var kolon = document.getElementById('raporKolon');
    var stt = document.getElementById('repStt');
    if (!kolon || !stt || typeof MutationObserver === 'undefined') return;
    var son = '', zaman = null;
    function kontrol() {
      var t = (stt.innerText || '').trim();
      if (!/\d{2}[.\/]\d{2}[.\/]\d{4}/.test(t)) return;
      var imza = t + '|' + ((document.getElementById('repBtt') || {}).innerText || '');
      if (imza === son) return;
      var ilk = !son;
      son = imza;
      ss('infazci_hesap_yapildi', '1');
      olay('hesaplama_yapildi', { ilk_hesap: ilk ? 'evet' : 'hayir' });
    }
    new MutationObserver(function () { clearTimeout(zaman); zaman = setTimeout(kontrol, 4000); })
      .observe(kolon, { childList: true, subtree: true, characterData: true });
    var yazdir = window.print;
    window.print = function () { olay('rapor_yazdir'); return yazdir.apply(window, arguments); };
  }

  function gecisIzle() {
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
      if (u.hostname === location.hostname) {
        if (u.pathname === location.pathname) return;
        olay('site_ici_gecis', { kaynak_sayfa: location.pathname, hedef_sayfa: u.pathname,
          hesaptan_sonra: ss('infazci_hesap_yapildi') ? 'evet' : 'hayir' });
      } else if (/youtube\.com|youtu\.be|instagram\.com|tiktok\.com|x\.com|facebook\.com|threads\./.test(u.hostname)) {
        olay('sosyal_medyaya_gecis', { kaynak_sayfa: location.pathname, hedef: u.hostname });
      }
    }, true);
  }

  function basla() { hesapIzle(); gecisIzle(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla);
  else basla();
})();

/* İNFAZCI — çerezsiz ziyaretçi sayacı (Cloudflare Web Analytics, 2026-12-25).
   Çerez kullanmadığı için onaydan bağımsız çalışır; hesaplamaya girilen hiçbir bilgi gönderilmez. */
(function () {
  if (!/(^|\.)infazci\.com\.tr$/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "454fa3967c0949929abb4f50f0b482ec"}');
  document.body.appendChild(s);
})();
