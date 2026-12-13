#!/usr/bin/env node
/**
 * RADPYS V4 — Statik HTML Ön-Derleme (Pre-Render / SSR Snapshot) Betiği
 *
 * JavaScript çalıştırmayan arama ve AI botları (GPTBot, ClaudeBot, PerplexityBot, CCBot)
 * için 10 kök HTML sayfasının navigasyon, footer ve dinamik gövde içeriklerini
 * doğrudan statik HTML olarak gömer. İdempotent çalışır.
 *
 * Kullanım:
 *   node scripts/prerender-pages.js
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'assets', 'js', 'content');
const VERSION_JSON_PATH = path.join(ROOT, 'version.json');

const ROOT_HTML_FILES = [
  'index.html',
  'moduller.html',
  'fiyatlandirma.html',
  'gelistirme-planlari.html',
  'kaynaklar.html',
  'hakkimizda.html',
  'referanslar.html',
  'iletisim.html',
  'gizlilik.html',
  'changelog.html',
];

const DEFAULT_NAV_LINKS = [
  { href: 'moduller.html', label: 'Modüller' },
  { href: 'gelistirme-planlari.html', label: 'Yol Haritası' },
  { href: 'fiyatlandirma.html', label: 'Fiyatlandırma' },
  { href: 'help/index.html', label: 'Dokümanlar' },
  { href: 'kaynaklar.html', label: 'Kaynaklar' },
  { href: 'hakkimizda.html', label: 'Hakkımızda' },
  { href: 'iletisim.html', label: 'İletişim' },
];

function loadRadpysData() {
  const sandbox = { window: {} };
  const files = ['site-config.js', 'modules.js', 'pricing.js', 'blog.js', 'pages.js'];
  for (const file of files) {
    const filePath = path.join(CONTENT_DIR, file);
    if (fs.existsSync(filePath)) {
      const code = fs.readFileSync(filePath, 'utf8');
      vm.runInNewContext(code, sandbox, { filename: file });
    }
  }
  const R = sandbox.window.RADPYS || {};
  if (fs.existsSync(VERSION_JSON_PATH)) {
    try {
      const vData = JSON.parse(fs.readFileSync(VERSION_JSON_PATH, 'utf8'));
      if (vData && vData.version) {
        const rawVer = String(vData.version).replace(/^v/i, '');
        const parts = rawVer.split('.');
        const series = parts.length >= 3 ? `V${parts[0]}.${parts[1]}.${parts[2]}` : `V${rawVer}`;
        R.VERSION_INFO = Object.assign({}, R.VERSION_INFO || {}, {
          version: rawVer,
          series,
          release_date: vData.release_date || '',
          download_url: vData.download_url || 'https://download.radpys.com.tr/releases/RADPYS_Setup_latest.exe',
        });
      }
    } catch (_) {}
  }
  return R;
}

function getConfig(R) {
  const vInfo = R.VERSION_INFO || {
    version: '4.0.6.21',
    series: 'V4.0.6',
    release_date: '2026-12-13',
    download_url: 'https://download.radpys.com.tr/releases/RADPYS_Setup_latest.exe',
  };
  const siteCfg = R.SITE_CONFIG || {};
  return {
    versionInfo: vInfo,
    navLinks: siteCfg.navLinks || DEFAULT_NAV_LINKS,
    downloadUrl: vInfo.download_url || siteCfg.downloadUrl || 'https://download.radpys.com.tr/releases/RADPYS_Setup_latest.exe',
    moduleCount: (R.MODULES && R.MODULES.length) || (R.STATS && R.STATS.modules) || 23,
    socials: siteCfg.socials || {
      linkedin: 'https://www.linkedin.com/in/cem-kara-633b11429',
      facebook: 'https://www.facebook.com/profile.php?id=61593139902770',
      youtube: 'https://www.youtube.com/@RADPYS_V4',
    },
  };
}

function buildNavMarkup(cfg, currentFile) {
  const links = cfg.navLinks
    .map((l) => {
      const isActive = currentFile === l.href;
      return `<a href="${l.href}" class="nav-link text-sm text-slate-300 hover:text-white transition-colors${isActive ? ' active text-white' : ''}">${l.label}</a>`;
    })
    .join('');

  return `
        <header id="topnav" class="fixed top-0 inset-x-0 z-50 transition-all duration-300">
          <nav aria-label="Ana menü" class="container-narrow h-16 flex items-center justify-between">
            <a href="/" class="flex items-center gap-2.5 group">
              <img src="images/logo.webp" data-radpys-logo alt="RADPYS Radyoloji Yönetim Sistemi Logo" loading="eager" fetchpriority="high" decoding="async" class="w-8 h-8 object-contain transition-transform group-hover:scale-105" width="32" height="32" />
              <span class="font-display text-lg font-bold tracking-wide">RADPYS<span class="text-neon-teal">.</span></span>
            </a>

            <div class="hidden lg:flex items-center gap-6">${links}</div>

            <div class="hidden lg:flex items-center gap-3">
              <a href="${cfg.downloadUrl}" data-radpys-download class="btn btn-outline">Demo İndir</a>
            </div>

            <button id="mobile-toggle" class="lg:hidden p-2" aria-label="Menü">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
          </nav>

          <div id="mobile-menu" class="lg:hidden overflow-hidden max-h-0 transition-[max-height] duration-300 border-t border-white/5 bg-[#0a0f1e]/95 backdrop-blur-xl">
            <div class="px-6 py-5 flex flex-col gap-2">
              ${cfg.navLinks.map((l) => `<a href="${l.href}" class="py-2 text-slate-300 text-sm">${l.label}</a>`).join('')}
              <a href="${cfg.downloadUrl}" data-radpys-download class="btn btn-outline mt-3 justify-center">Demo İndir</a>
            </div>
          </div>
        </header>`.trim();
}

function buildFooterMarkup(cfg) {
  const year = new Date().getFullYear();
  return `
        <footer class="relative mt-24 border-t border-white/5" style="background:#070b16">
          <div class="container-narrow py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
            <div class="col-span-2">
              <a href="/" class="flex items-center gap-2.5 group">
                <img src="images/logo.webp" data-radpys-logo alt="RADPYS Radyoloji Yönetim Sistemi Logo" loading="lazy" decoding="async" class="w-8 h-8 object-contain transition-transform group-hover:scale-105" width="32" height="32" />
                <span class="font-display text-lg font-bold tracking-wide">RADPYS<span class="text-neon-teal">.</span></span>
              </a>
              <p class="mt-4 text-sm text-slate-400 max-w-md leading-relaxed">
                Radyasyon çalışanları & departman yönetim sistemi. Nöbet, dozimetre, izin, RKE DIN 6857-1, ortam dozu krokisi, resmi tutanaklar ve olay bildirimi süreçlerini KVKK uyumlu PostgreSQL altyapısıyla tek platformda toplar.
              </p>

              <!-- Sosyal Medya Profilleri -->
              <div class="mt-5 flex items-center gap-3">
                <a href="${cfg.socials.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="RADPYS LinkedIn Profili" class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-teal-400/50 hover:bg-teal-500/10 flex items-center justify-center text-slate-300 hover:text-teal-300 transition-all">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="${cfg.socials.facebook}" target="_blank" rel="noopener noreferrer" aria-label="RADPYS Facebook Sayfası" class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-teal-400/50 hover:bg-teal-500/10 flex items-center justify-center text-slate-300 hover:text-teal-300 transition-all">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="${cfg.socials.youtube}" target="_blank" rel="noopener noreferrer" aria-label="RADPYS YouTube Kanalı" class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-teal-400/50 hover:bg-teal-500/10 flex items-center justify-center text-slate-300 hover:text-teal-300 transition-all">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>

              <p class="mt-6 text-xs font-mono uppercase tracking-[0.2em] text-slate-400">© ${year} RADPYS — Tüm hakları saklıdır · <span data-radpys-version="v{v}">v${cfg.versionInfo.version}</span></p>
            </div>
            <div>
              <p class="text-xs uppercase tracking-[0.2em] text-neon-teal font-mono">Ürün</p>
              <ul class="mt-4 space-y-2 text-sm text-slate-300">
                <li><a href="moduller.html" class="hover:text-white">Modüller (<span data-radpys-module-count>${cfg.moduleCount}</span>)</a></li>
                <li><a href="gelistirme-planlari.html" class="hover:text-white">Ar-Ge & Yol Haritası</a></li>
                <li><a href="fiyatlandirma.html" class="hover:text-white">Fiyatlandırma</a></li>
                <li><a href="help/index.html" class="hover:text-white">Dokümanlar & Kılavuz</a></li>
              </ul>
            </div>
            <div>
              <p class="text-xs uppercase tracking-[0.2em] text-neon-teal font-mono">Kurumsal & Destek</p>
              <ul class="mt-4 space-y-2 text-sm text-slate-300">
                <li><a href="hakkimizda.html" class="hover:text-white">Hakkımızda</a></li>
                <li><a href="changelog.html" class="hover:text-white">Sürüm Notları</a></li>
                <li><a href="kaynaklar.html" class="hover:text-white">Kaynaklar & Mevzuat</a></li>
                <li><a href="gizlilik.html" class="hover:text-white">Gizlilik & KVKK</a></li>
                <li><a href="iletisim.html" class="hover:text-white">İletişim & Demo</a></li>
              </ul>
            </div>
          </div>
          <div style="height:1px; width:100%; background:linear-gradient(90deg,transparent,rgba(20,184,166,0.4),transparent)"></div>
        </footer>`.trim();
}

function buildModulesListHtml(R) {
  return (R.MODULES || [])
    .map((m, i) => {
      const guideUrl = `help/${m.guideFile || 'index.html'}`;
      const title = m.fullTitle || m.name;
      const subtitle = m.lead || m.desc;
      return `
        <div id="m-${m.n}" class="reveal is-visible scroll-mt-24 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}">
          <div class="lg:col-span-7 relative" style="direction:ltr">
            <div class="absolute -inset-6 pointer-events-none" style="background:radial-gradient(circle at 30% 20%, rgba(34,211,238,0.28), transparent 70%); filter:blur(30px)"></div>
            <div class="relative rounded-2xl overflow-hidden border border-white/10 glass shadow-2xl">
              <div class="flex items-center justify-between px-4 py-2.5 border-b border-white/5" style="background:rgba(0,0,0,0.5)">
                <div class="flex gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span><span class="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span><span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span></div>
                <span class="font-mono text-[11px] tracking-[0.2em] text-cyan-300 font-semibold uppercase">RADPYS V4 / MODÜL ${m.n}</span>
                <span class="text-neon-teal text-xs">● AKTİF</span>
              </div>
              <div class="relative bg-slate-950 p-2 flex items-center justify-center min-h-[300px] sm:min-h-[360px]" style="background:#090d16">
                <img src="${m.img}" alt="${title} Ekran Görüntüsü — RADPYS V4" loading="lazy" decoding="async" class="rounded-xl w-full h-auto max-h-[380px] object-contain shadow-lg border border-white/5 transition-all duration-300 hover:scale-[1.01]" />
              </div>
              <div class="px-4 py-2.5 border-t border-white/5 bg-slate-900/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span class="text-slate-300">Ekran: ${m.img.split('/').pop()}</span>
                <a href="${guideUrl}" class="text-neon-cyan hover:underline inline-flex items-center gap-1 font-sans font-medium">Rehberi Aç →</a>
              </div>
            </div>
          </div>
          <div class="lg:col-span-5" style="direction:ltr">
            <div class="flex items-center gap-3">
              <span class="chapter-number text-neon-teal font-display" style="font-size:3.75rem; line-height:1">${m.n}</span>
            </div>
            <h2 class="mt-4 font-display text-2xl md:text-3xl lg:text-4xl tracking-tight text-white">${title}</h2>
            <p class="mt-2 text-base md:text-lg text-neon-cyan font-medium">${subtitle}</p>
            <ul class="mt-6 space-y-2.5">
              ${(m.features || []).map((f) => `<li class="flex gap-3 text-slate-300 text-sm md:text-base"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px;flex-shrink:0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>${f}</span></li>`).join('')}
            </ul>
            <div class="mt-6 p-4 border-l-2 rounded-r-xl" style="border-color:rgba(20,184,166,0.8); background:rgba(20,184,166,0.08)">
              <span class="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-teal block mb-1 font-bold">Klinik Katkı & Yasal Güvence</span>
              <p class="text-sm text-slate-200 leading-relaxed">${m.benefit}</p>
            </div>
            <div class="mt-6">
              <a href="${guideUrl}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold border border-teal-500/30 bg-teal-500/10 text-teal-300 hover:bg-teal-500/20 hover:border-teal-400/60 transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                <span>${title} Detaylı Kılavuzunu İncele</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>`;
    })
    .join('');
}

function buildFutureModulesHtml(R) {
  return (R.FUTURE_MODULES || [])
    .map(
      (f) => `
        <div class="reveal is-visible rounded-2xl border border-white/10 p-6 glass flex flex-col justify-between">
          <div>
            <span class="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium border ${f.badgeColor}">${f.badge}</span>
            <h3 class="mt-4 font-display text-xl">${f.name}</h3>
            <p class="text-xs font-mono text-neon-cyan mt-1">${f.highlight}</p>
            <p class="mt-3 text-sm text-slate-300 leading-relaxed">${f.desc}</p>
          </div>
          <div class="mt-6 pt-4 border-t border-white/5">
            <span class="font-mono text-[11px] text-slate-400 tracking-wider uppercase">${f.tag}</span>
          </div>
        </div>`
    )
    .join('');
}

function buildPricingTiersHtml(R, cfg) {
  const rawVer = cfg.versionInfo.version || '4.0.6.21';
  const currentPeriod = 12;
  return (R.TIERS_DATA || [])
    .map((t) => {
      let borderStyle = 'border-white/10 bg-white/[0.02]';
      let containerStyle = '';
      if (t.isElite) {
        borderStyle = 'border-cyan-400/60 bg-gradient-to-b from-cyan-950/40 via-slate-900/80 to-slate-950/90';
        containerStyle = 'box-shadow: 0 0 60px -10px rgba(34, 211, 238, 0.25);';
      } else if (t.highlight || t.isPro) {
        borderStyle = 'border-neon-teal/50 bg-slate-900/60';
        containerStyle = 'background:linear-gradient(180deg, rgba(20,184,166,0.1), rgba(15,23,42,0.6)); box-shadow:0 0 50px -15px rgba(20,184,166,0.3);';
      }

      let priceSection = '';
      if (t.isElite) {
        priceSection = `
                        <div class="flex items-baseline flex-wrap gap-x-2 gap-y-1">
                          <span class="font-display text-2xl sm:text-3xl lg:text-3xl xl:text-3xl tracking-tight whitespace-nowrap text-cyan-300 font-semibold">Özel Teklif</span>
                        </div>
                        <div class="mt-1 text-xs text-cyan-400/80 font-medium">Kurumunuza özel proje & lisanslama</div>`;
      } else {
        const pInfo = t.prices[currentPeriod];
        const formattedTotal = pInfo.monthly.replace(' ₺', '&nbsp;₺');
        priceSection = `
                        <div class="flex items-baseline flex-wrap gap-x-2 gap-y-1">
                          <span class="font-display text-2xl sm:text-3xl lg:text-3xl xl:text-3xl tracking-tight whitespace-nowrap">${formattedTotal}</span>
                          <span class="text-slate-400 text-xs whitespace-nowrap">/ ay</span>
                        </div>
                        ${pInfo.note ? `<div class="mt-1 text-xs text-teal-400 font-medium">${pInfo.note}</div>` : '<div class="mt-1 text-xs text-slate-400">Standart tarife</div>'}`;
      }

      const lockedSection =
        t.locked && t.locked.length
          ? `
                      <div class="mt-4 border-t border-white/10 pt-4 text-xs text-slate-400 font-medium">Kilitli / Erişilemeyen Modüller</div>
                      <ul class="mt-2 text-xs text-slate-400 space-y-1">
                        ${t.locked.map((l) => `<li>• ${l}</li>`).join('')}
                      </ul>`
          : '';

      const badgeText = t.isElite ? `En Kapsamlı (v${rawVer})` : t.badge || (t.isPro ? 'En Çok Tercih Edilen' : null);

      return `
          <div class="reveal is-visible relative flex flex-col justify-between h-full rounded-2xl border p-5 sm:p-6 lg:p-6 ${borderStyle}" style="${containerStyle}">
            <div>
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-display text-xl sm:text-2xl ${t.isElite ? 'text-cyan-300 font-bold' : ''}">${t.name}</h3>
                ${badgeText ? `<span ${t.isElite ? 'data-radpys-version="En Kapsamlı (v{v})"' : ''} class="px-2.5 py-1 rounded-full text-[9px] font-mono uppercase tracking-[0.18em] font-bold ${t.isElite ? 'bg-cyan-400 text-slate-950' : 'bg-teal-500 text-slate-950'}">${badgeText}</span>` : ''}
              </div>
              <div class="mt-2 inline-block px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-white/5 border border-white/10 ${t.isElite ? 'text-cyan-300 border-cyan-500/30' : 'text-teal-300'}">
                ${t.capacity}
              </div>
              <p class="mt-3 text-xs sm:text-sm text-slate-400" style="min-height:2.8rem">${t.desc}</p>
              <div class="mt-5">
                ${priceSection}
              </div>
              <ul class="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                ${t.features.map((f) => `<li class="flex gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${t.isElite ? '#22d3ee' : '#10b981'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>${f}</li>`).join('')}
              </ul>
              ${lockedSection}
            </div>
            <div class="mt-8"><a href="${t.shopierUrl}" ${t.shopierUrl.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn ${t.isElite ? 'btn-primary bg-cyan-400 text-slate-950' : 'btn-primary'}">${t.cta}</a></div>
          </div>`;
    })
    .join('');
}

function buildPricingFaqHtml(R) {
  return (R.PRICING_FAQ || []).map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('');
}

function buildRoadmapContentHtml(R) {
  const roadmap = (R.PAGE_CONTENT && R.PAGE_CONTENT.roadmap) || {};
  const waveTheme = {
    teal: {
      headerBorder: 'border-teal-500/20',
      numBox: 'bg-teal-500/10 border-teal-500/30 text-teal-400',
      kicker: 'text-teal-400',
      cardBorder: 'border-teal-500/20 hover:border-teal-400/60',
      codeBadge: 'bg-teal-500/10 text-teal-300 border-teal-500/20',
      titleHover: 'group-hover:text-teal-300',
      checkColor: 'text-teal-400',
      glowBg: 'bg-teal-500/10',
    },
    cyan: {
      headerBorder: 'border-cyan-500/20',
      numBox: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
      kicker: 'text-cyan-400',
      cardBorder: 'border-cyan-500/20 hover:border-cyan-400/60',
      codeBadge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
      titleHover: 'group-hover:text-cyan-300',
      checkColor: 'text-cyan-400',
      glowBg: 'bg-cyan-500/10',
    },
    purple: {
      headerBorder: 'border-purple-500/20',
      numBox: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
      kicker: 'text-purple-400',
      cardBorder: 'border-purple-500/20 hover:border-purple-400/60',
      codeBadge: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
      titleHover: 'group-hover:text-purple-300',
      checkColor: 'text-purple-400',
      glowBg: 'bg-purple-500/10',
    },
  };

  return (roadmap.waves || [])
    .map((w) => {
      const t = waveTheme[w.color] || waveTheme.teal;
      const phasesHtml = (w.phases || [])
        .map((p) => {
          const bulletLayout = p.twoColBullets ? 'grid sm:grid-cols-2 gap-3' : 'space-y-2.5';
          return `
                        <div class="glass p-7 rounded-3xl border ${t.cardBorder} transition-all flex flex-col justify-between group ${p.glow ? 'relative overflow-hidden' : ''}">
                            ${p.glow ? `<div class="absolute -right-12 -top-12 w-32 h-32 ${t.glowBg} rounded-full blur-2xl"></div>` : ''}
                            <div>
                                <div class="flex items-center justify-between gap-2 mb-4">
                                    <span class="px-3 py-1 rounded-lg text-xs font-mono font-semibold border ${t.codeBadge}">${p.code}</span>
                                    <span class="text-xs font-mono ${p.statusColor || t.kicker} flex items-center gap-1.5">
                                        ${p.statusDot ? `<span class="w-1.5 h-1.5 rounded-full ${p.statusDot}"></span>` : ''}
                                        ${p.status}
                                    </span>
                                </div>
                                <h3 class="font-display ${p.twoColBullets ? 'text-2xl' : 'text-xl'} font-bold text-white ${t.titleHover} transition-colors">
                                    ${p.title}
                                </h3>
                                <p class="text-slate-300 ${p.twoColBullets ? 'text-base' : 'text-sm'} mt-3 leading-relaxed">
                                    ${p.desc}
                                </p>
                                <div class="mt-6 pt-5 border-t border-white/5 ${bulletLayout}">
                                    ${(p.bullets || [])
                                      .map(
                                        (b) => `
                                        <div class="text-xs font-mono text-slate-400 flex items-start gap-2">
                                            <span class="${p.statusColor || t.checkColor} font-bold">✓</span>
                                            <span>${b}</span>
                                        </div>`
                                      )
                                      .join('')}
                                </div>
                            </div>
                            <div class="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                                <span>${p.footerLeft}</span>
                                <span class="${p.statusColor || t.kicker}">${p.footerRight}</span>
                            </div>
                        </div>`;
        })
        .join('');

      return `
                    <div class="wave-block" id="wave-${w.num}-block" data-wave-id="${w.id}">
                        <div class="flex items-center gap-4 mb-10 pb-4 border-b ${t.headerBorder}">
                            <div class="w-12 h-12 rounded-2xl border ${t.numBox} flex items-center justify-center font-display text-2xl font-bold">
                                ${w.num}
                            </div>
                            <div>
                                <span class="text-xs font-mono uppercase tracking-widest ${t.kicker}">${w.kicker}</span>
                                <h2 class="font-display text-2xl md:text-4xl font-bold text-white">
                                    ${w.title}
                                </h2>
                            </div>
                        </div>
                        <div class="grid ${w.gridCols || 'lg:grid-cols-3'} gap-6">
                            ${phasesHtml}
                        </div>
                    </div>`;
    })
    .join('');
}

function buildTechPillarsHtml(R) {
  const roadmap = (R.PAGE_CONTENT && R.PAGE_CONTENT.roadmap) || {};
  const badgeColors = {
    teal: 'bg-teal-500/10 text-teal-300',
    cyan: 'bg-cyan-500/10 text-cyan-300',
    purple: 'bg-purple-500/10 text-purple-300',
    pink: 'bg-pink-500/10 text-pink-300',
  };
  return (roadmap.techPillars || [])
    .map(
      (tp) => `
                    <div class="glass p-6 rounded-2xl border border-white/5">
                        <div class="w-10 h-10 rounded-xl ${badgeColors[tp.color] || badgeColors.teal} flex items-center justify-center font-bold mb-4 font-mono text-sm">${tp.badge}</div>
                        <h3 class="font-display font-bold text-lg text-white">${tp.title}</h3>
                        <p class="text-slate-400 text-sm mt-2">${tp.desc}</p>
                    </div>`
    )
    .join('');
}

function buildRoadmapFaqHtml(R) {
  const roadmap = (R.PAGE_CONTENT && R.PAGE_CONTENT.roadmap) || {};
  return (roadmap.faq || [])
    .map(
      (f) => `
                    <div class="glass p-5 rounded-2xl border border-white/5">
                        <h3 class="font-display font-semibold text-white text-base">${f.q}</h3>
                        <p class="text-slate-400 text-sm mt-2 leading-relaxed">${f.a}</p>
                    </div>`
    )
    .join('');
}

function buildBlogGridHtml(R) {
  return (R.BLOG_POSTS || [])
    .map(
      (p) => `
              <a href="kaynaklar.html?slug=${encodeURIComponent(p.slug)}" class="reveal is-visible block h-full group">
                <article class="card card-lift overflow-hidden h-full">
                  <div class="relative overflow-hidden bg-black/40" style="aspect-ratio:16/10">
                    <img src="${p.cover}" alt="${p.title}" loading="lazy" decoding="async" style="width:100%; height:100%; object-fit:cover; opacity:0.7" />
                    <div class="absolute inset-0" style="background:linear-gradient(0deg, #0a0f1e, transparent)"></div>
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.2em] text-neon-cyan" style="background:rgba(0,0,0,0.6); backdrop-filter:blur(4px); border:1px solid rgba(255,255,255,0.1)">${p.category}</span>
                  </div>
                  <div class="p-6">
                    <h3 class="font-display text-xl leading-snug group-hover:text-neon-cyan transition-colors">${p.title}</h3>
                    <p class="mt-2 text-sm text-slate-400" style="display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden">${p.excerpt}</p>
                    <div class="mt-5 flex items-center justify-between text-xs text-slate-400">
                      <span>${p.author}</span>
                      <span>${p.readTime} dk</span>
                    </div>
                  </div>
                </article>
              </a>`
    )
    .join('');
}

function buildAboutStackHtml(R) {
  const about = (R.PAGE_CONTENT && R.PAGE_CONTENT.about) || {};
  return (about.stack || [])
    .map(
      (s) => `
          <div class="reveal is-visible card p-7 h-full">
            <div class="w-11 h-11 rounded-xl grid place-items-center" style="background:rgba(34,211,238,0.1); border:1px solid rgba(34,211,238,0.25); color:#67e8f9">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${s.icon}"/></svg>
            </div>
            <h3 class="mt-6 font-display text-xl">${s.name}</h3>
            <p class="mt-2 text-sm text-slate-400 leading-relaxed">${s.desc}</p>
          </div>`
    )
    .join('');
}

function buildAboutVisionHtml(R) {
  const about = (R.PAGE_CONTENT && R.PAGE_CONTENT.about) || {};
  return (about.visionCards || [])
    .map(
      (v) => `
                <div class="reveal is-visible card p-6 border border-white/10">
                    <div class="font-mono text-xs ${v.color} font-semibold">${v.tag}</div>
                    <h3 class="mt-2 font-display text-lg font-bold">${v.title}</h3>
                    <p class="mt-2 text-xs text-slate-300 leading-relaxed">${v.desc}</p>
                </div>`
    )
    .join('');
}

function buildReferanslarStatsHtml(R) {
  const STATS = R.STATS || {};
  const items = [
    { k: 'institutions', label: 'Kurum', suf: '+' },
    { k: 'users', label: 'Aktif Kullanıcı', suf: '+' },
    { k: 'years', label: 'Yıllık Deneyim', suf: '' },
    { k: 'modules', label: 'Entegre Modül', suf: '' },
  ];
  return items
    .map(
      (s) => `
          <div class="reveal is-visible border-t border-white/10 pt-6">
            <div class="font-display text-5xl md:text-6xl text-glow-teal">${STATS[s.k]}${s.suf}</div>
            <div class="mt-2 font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400">${s.label}</div>
          </div>`
    )
    .join('');
}

function buildTestimonialsHtml(R) {
  return (R.TESTIMONIALS || [])
    .map(
      (t) => `
          <div class="reveal is-visible card card-lift p-7 h-full flex flex-col">
            <div class="font-display text-3xl text-neon-teal leading-none">"</div>
            <p class="mt-2 text-white/90 font-display text-lg leading-snug">${t.quote}</p>
            <div class="mt-auto pt-6 flex items-center gap-3">
              <img src="${t.avatar}" alt="${t.author} — ${t.role}" width="44" height="44" loading="lazy" decoding="async" class="w-11 h-11 rounded-full object-cover ring-1 ring-white/20" />
              <div><div class="text-sm">${t.author}</div><div class="text-xs text-slate-400">${t.role} · ${t.org}</div></div>
            </div>
          </div>`
    )
    .join('');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function injectIntoContainer(html, containerId, innerHtml) {
  const startMarker = `<!-- prerender:start:${containerId} -->`;
  const endMarker = `<!-- prerender:end:${containerId} -->`;
  const wrapped = `${startMarker}\n${innerHtml}\n${endMarker}`;

  if (html.includes(startMarker) && html.includes(endMarker)) {
    const markerRe = new RegExp(`${escapeRegExp(startMarker)}[\\s\\S]*?${escapeRegExp(endMarker)}`, 'g');
    return html.replace(markerRe, () => wrapped);
  }

  if (containerId === 'site-nav') {
    const existingNavRe = /(<div\s+id="site-nav">)[\s\S]*?<\/header>\s*(<\/div>)/i;
    if (existingNavRe.test(html)) {
      return html.replace(existingNavRe, (_, open, close) => `${open}\n${wrapped}\n${close}`);
    }
  }
  if (containerId === 'site-footer') {
    const existingFootRe = /(<div\s+id="site-footer">)[\s\S]*?<\/footer>\s*(<\/div>)/i;
    if (existingFootRe.test(html)) {
      return html.replace(existingFootRe, (_, open, close) => `${open}\n${wrapped}\n${close}`);
    }
  }

  const emptyDivRe = new RegExp(`(<div\\b[^>]*\\bid="${escapeRegExp(containerId)}"[^>]*>)\\s*(<\\/div>)`, 'i');
  if (emptyDivRe.test(html)) {
    return html.replace(emptyDivRe, (_, open, close) => `${open}\n${wrapped}\n${close}`);
  }

  return html;
}

function writeIfChanged(filePath, newContent, label) {
  const oldContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
  if (oldContent.replace(/\r\n/g, '\n') === newContent.replace(/\r\n/g, '\n')) {
    console.log(`[prerender] ✓ Güncel: ${label}`);
    return false;
  }
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log(`[prerender] ↻ Güncellendi: ${label}`);
  return true;
}

function prerenderAll() {
  const R = loadRadpysData();
  const cfg = getConfig(R);
  const footerHtml = buildFooterMarkup(cfg);

  const pageInjections = {
    'moduller.html': {
      'modules-list': buildModulesListHtml(R),
      'future-modules-grid': buildFutureModulesHtml(R),
    },
    'fiyatlandirma.html': {
      tiers: buildPricingTiersHtml(R, cfg),
      faq: buildPricingFaqHtml(R),
    },
    'gelistirme-planlari.html': {
      'roadmap-content': buildRoadmapContentHtml(R),
      'tech-pillars-grid': buildTechPillarsHtml(R),
      'roadmap-faq-list': buildRoadmapFaqHtml(R),
    },
    'kaynaklar.html': {
      'post-grid': buildBlogGridHtml(R),
    },
    'hakkimizda.html': {
      stack: buildAboutStackHtml(R),
      'vision-cards': buildAboutVisionHtml(R),
    },
    'referanslar.html': {
      'stats-grid': buildReferanslarStatsHtml(R),
      tst: buildTestimonialsHtml(R),
    },
  };

  let changedCount = 0;
  for (const file of ROOT_HTML_FILES) {
    const filePath = path.join(ROOT, file);
    if (!fs.existsSync(filePath)) continue;
    let html = fs.readFileSync(filePath, 'utf8');
    html = injectIntoContainer(html, 'site-nav', buildNavMarkup(cfg, file));
    html = injectIntoContainer(html, 'site-footer', footerHtml);

    const extra = pageInjections[file];
    if (extra) {
      for (const [id, content] of Object.entries(extra)) {
        html = injectIntoContainer(html, id, content);
      }
    }

    if (writeIfChanged(filePath, html, file)) {
      changedCount++;
    }
  }
  return changedCount;
}

if (require.main === module) {
  const updated = prerenderAll();
  console.log(`\n✅ Statik ön-derleme tamamlandı (${updated} dosya güncellendi).`);
}

module.exports = { prerenderAll };
