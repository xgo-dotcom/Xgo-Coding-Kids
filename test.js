// regression: xgo meta description snippet standard (1 Jan 2027)
{const _mdFs=require('fs');for(const _f of _mdFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_mdFs.readFileSync(__dirname+'/'+_f,'utf8');const _m=_h.match(/<meta name="description" content="([^"]*)"/);if(_m&&(_m[1].length<50||_m[1].length>160))throw new Error(_f+' meta description is '+_m[1].length+' characters: search engines truncate the snippet around 160 or ignore an over-long description and invent their own, so keep the controlled honest summary between 50 and 160 characters (full detail belongs on the page)');}}
// regression: xgo 404 favicon standard (1 Jan 2027)
{const _nfFs=require('fs');const _nfP=__dirname+'/404.html';if(_nfFs.existsSync(_nfP)){const _nfH=_nfFs.readFileSync(_nfP,'utf8');const _nfM=_nfH.match(/<link[^>]*rel="icon"[^>]*href="([^"]+)"/);if(!_nfM)throw new Error('404.html must link a favicon so a mistyped deep link still shows the Xgo mark, not the browser blank icon');if(!_nfM[1].startsWith('data:')&&!_nfFs.existsSync(__dirname+'/'+_nfM[1].split('?')[0]))throw new Error('404.html favicon '+_nfM[1]+' must be a file this package actually ships');if(_nfH.includes('icon.svg')&&!_nfFs.existsSync(__dirname+'/icon.svg'))throw new Error('404.html must not reference icon.svg, which this package does not ship');}}
// regression: xgo copyright year rollover standard (1 Jan 2027)
{const _cyFs=require('fs');for(const _f of _cyFs.readdirSync(__dirname)){if(_f==='CHANGELOG.md'||_f==='test.js'||_f==='tests.js')continue;if(!/\.(html|md|txt|js)$/.test(_f)&&_f!=='LICENSE')continue;const _t=_cyFs.readFileSync(__dirname+'/'+_f,'utf8');if(/© 2026(?!–2027)/.test(_t)||/Copyright \(c\) 2026(?!–2027)/.test(_t))throw new Error(_f+' copyright notice must read © 2026–2027 (first published 2026, still updated 2027), not a bare © 2026');}}
// regression: xgo 404 deep-path root standard (1 Jan 2027)
{const _nfFs=require('fs');const _nf=_nfFs.readFileSync(__dirname+'/404.html','utf8');const _man=JSON.parse(_nfFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_nf.includes('xgo 404 deep-path root standard')||!_nf.includes(JSON.stringify(_man.name))||!_nf.includes('fetch(root+"manifest.webmanifest"')||!_nf.includes('register(root+"sw.js"'))throw new Error('404.html must find its real package root from a deep mistyped URL (manifest-name probe) so the home link and offline shell do not 404 again');}
// regression: xgo apple-touch-icon PNG standard (1 Jan 2027)
{const _atFs=require('fs');for(const _f of _atFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html'&&f!=='preview.html')){const _h=_atFs.readFileSync(__dirname+'/'+_f,'utf8');const _m=_h.match(/<link[^>]*rel="apple-touch-icon"[^>]*>/);if(_m){if(!/href="[^"]+\.png"/.test(_m[0]))throw new Error(_f+' apple-touch-icon must be a PNG file: iOS ignores WebP/SVG touch icons and falls back to a page screenshot');const _href=(_m[0].match(/href="([^"]+)"/)||[])[1];if(_href&&!_atFs.existsSync(__dirname+'/'+_href.split('#')[0].split('?')[0]))throw new Error(_f+' apple-touch-icon PNG missing on disk: '+_href);}}}
// regression: xgo sw cache-write lifetime standard (1 Jan 2027)
{const _cwFs=require('fs');const _cwSw=_cwFs.readFileSync(__dirname+'/sw.js','utf8');if(_cwSw.indexOf('c.put("./index.html"')>=0||_cwSw.indexOf('caches.match(')>=0||_cwSw.split('c.put(req, copy)').length!==3||_cwSw.indexOf('c.match(req, { ignoreSearch: true })')<0||_cwSw.split('event.waitUntil(response.then(() => write).catch(() => {}));').length!==3||_cwSw.split('event.respondWith(response);').length!==3)throw new Error('xgo sw cache-write lifetime standard: sw.js must cache each navigation under its own URL (a 404/companion page must never overwrite the cached home page), fall back offline to that page then ./index.html from its own cache, and tie both cache writes to the fetch event with waitUntil so the browser cannot kill the worker before the upgraded copy is stored');}
// regression: xgo icon precache standard (1 Jan 2027)
{const _ipFs=require('fs');const _ipSw=_ipFs.readFileSync(__dirname+'/sw.js','utf8');const _ipShell=(_ipSw.match(/const SHELL = \[([^\]]*)\]/)||[])[1]||'';if(/icon-[^"']*\.png/.test(_ipShell))throw new Error('sw.js SHELL must not precache install-only icon PNGs (icon-192/512/maskable): the browser fetches them for install, precaching wastes phone data on first visit');const _ipM=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _ipSrcs=(_ipM.icons||[]).map(i=>i.src);for(const _s of ['icon-192.png','icon-512.png','icon-maskable-512.png'])if(!_ipSrcs.includes(_s))throw new Error('manifest.webmanifest must still list '+_s+' as an install icon');}
// regression: xgo maskable icon completion standard (1 Jan 2027)
{const _mcFs=require('fs');const _mc=JSON.parse(_mcFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _mcSw=_mcFs.readFileSync(__dirname+'/sw.js','utf8');for(const [_mcSrc,_mcPurpose] of [['icon-512.png','any'],['icon-maskable-512.png','maskable']]){const _mcE=(_mc.icons||[]).find(i=>i.src===_mcSrc);if(!_mcE||_mcE.sizes!=='512x512'||_mcE.type!=='image/png'||!String(_mcE.purpose||'').split(/\s+/).includes(_mcPurpose))throw new Error('manifest.webmanifest must declare '+_mcSrc+' as a 512x512 '+_mcPurpose+' PNG install icon so Android install dialogs and adaptive-icon masks show the logo uncropped');const _mcB=_mcFs.readFileSync(__dirname+'/'+_mcSrc);if(_mcB.length<33||_mcB.toString('ascii',1,4)!=='PNG'||_mcB.readUInt32BE(16)!==512||_mcB.readUInt32BE(20)!==512)throw new Error(_mcSrc+' must be a real 512x512 PNG (IHDR)');}}
// regression: xgo content security policy standard (1 Jan 2027)
{const _cspFs=require('fs');for(const _f of ['404.html','index.html']){const _h=_cspFs.readFileSync(__dirname+'/'+_f,'utf8');if(_h.indexOf('xgo content security policy standard')<0||_h.indexOf('http-equiv="Content-Security-Policy"')<0||_h.indexOf("object-src 'none'")<0||_h.indexOf("form-action 'self'")<0||_h.indexOf("base-uri 'self'")<0||_h.indexOf('unsafe-eval')>=0)throw new Error(_f+' must keep the content security policy standard so only its own files load and typed details cannot be posted elsewhere');}}
// regression: xgo deep-link page standard (1 Jan 2027)
{const _dlFs=require('fs');const _dl=_dlFs.readFileSync(__dirname+'/index.html','utf8');if(_dl.indexOf('xgo deep-link page standard')<0||_dl.indexOf('hashchange')<0||_dl.indexOf('location.hash')<0)throw new Error('index.html must keep the deep-link page router so manifest shortcuts and shared #page- links open the named page, not the default page');const _dlM=JSON.parse(_dlFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));for(const _s of (_dlM.shortcuts||[])){const _f=(_s.url||'').split('#')[1];if(_f&&_dl.indexOf('id="'+_f+'"')<0)throw new Error('manifest shortcut must point at a real page id: '+_s.url);}}
// regression: xgo install presentation standard (1 Jan 2027)
{const _ipFs=require('fs');const _ip=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(JSON.stringify(_ip.display_override)!==JSON.stringify(['standalone','minimal-ui'])||!_ip.launch_handler||_ip.launch_handler.client_mode!=='focus-existing'||_ip.prefer_related_applications!==false||(_ip.screenshots!==undefined&&(!Array.isArray(_ip.screenshots)||!_ip.screenshots.length||!_ip.screenshots.every(s=>s.src&&s.sizes&&s.type&&s.label&&(s.form_factor==='wide'||s.form_factor==='narrow')&&_ipFs.existsSync(__dirname+'/'+s.src)))))throw new Error('manifest.webmanifest must keep the install presentation standard: display fallback, single-window launch, no related-app detour, and any declared install screenshot real and labelled');}
// regression: xgo manifest shortcuts standard (1 Jan 2027)
{const _msFs=require('fs');const _ms=JSON.parse(_msFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!Array.isArray(_ms.shortcuts)||_ms.shortcuts.length<2||_ms.shortcuts.length>4||!_ms.shortcuts.every(s=>s.name&&s.url&&s.url.indexOf('#')>0&&Array.isArray(s.icons)&&s.icons.length&&_msFs.existsSync(__dirname+'/'+s.icons[0].src)))throw new Error('manifest.webmanifest must keep 2-4 real section shortcuts with existing icons so long-pressing the installed app icon jumps to a named section');}
// regression: xgo app identity standard (1 Jan 2027)
{const _aiFs=require('fs');const _aiH=_aiFs.readFileSync(__dirname+'/index.html','utf8');if(_aiH.indexOf('property="og:site_name" content="Xgo Australia"')<0||_aiH.indexOf('name="application-name" content="')<0)throw new Error('index.html must keep og:site_name Xgo Australia and application-name so shares and installs name this app properly');const _aiM=JSON.parse(_aiFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(_aiM.lang!=='en-AU'||_aiM.dir!=='ltr')throw new Error('manifest.webmanifest must keep lang en-AU and dir ltr');}
// regression: xgo install icons standard (1 Jan 2027)
{const _iiFs=require('fs');const _ii=JSON.parse(_iiFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _png=(_ii.icons||[]).filter(i=>i.type==='image/png');for(const _s of ['192x192']){const _e=_png.find(i=>i.sizes===_s);if(!_e||!_iiFs.existsSync(__dirname+'/'+_e.src))throw new Error('manifest.webmanifest must keep a real '+_s+' PNG install icon file');}}
// regression: xgo manifest categories standard (1 Jan 2027)
{const _mcFs=require('fs');const _mc=JSON.parse(_mcFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _valid=['books','business','education','entertainment','finance','fitness','food','games','government','health','kids','lifestyle','magazines','medical','music','navigation','news','personalization','photo','politics','productivity','security','shopping','social','sports','travel','utilities','weather'];if(!Array.isArray(_mc.categories)||!_mc.categories.length||!_mc.categories.every(c=>_valid.includes(c)))throw new Error('manifest.webmanifest must keep valid W3C categories so install dialogs group this app with its kind');}
// regression: xgo labelled role standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;{const _h=['index.html'].map(_f=>_fs.readFileSync(_read(_f),'utf8')).join('');if(_h.indexOf('role="group" aria-label=')<0)throw new Error('labelled elements must keep role=group so screen readers announce their names');}}
// regression: xgo reduced transparency standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo reduced transparency standard')<0||_h.indexOf('prefers-reduced-transparency:reduce')<0||_h.indexOf('backdrop-filter:none!important')<0)throw new Error(_f+' must keep the reduced transparency rule so frosted blur switches off when the buyer turns on Reduce Transparency');}}
// regression: xgo typography marker standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo typography marker standard')<0||_h.indexOf('font-kerning:normal')<0||_h.indexOf('text-rendering:optimizeLegibility')<0||_h.indexOf('::marker')<0)throw new Error(_f+' must keep the typography marker rule so text stays kerned, smoothed and list markers keep the catalogue accent');}}
// regression: xgo native field button standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo native field button standard')<0||_h.indexOf('::-webkit-search-cancel-button')<0||_h.indexOf('::-webkit-inner-spin-button')<0||_h.indexOf('::-webkit-calendar-picker-indicator')<0)throw new Error(_f+' must keep the native field button rule so search clear, number step and date picker buttons stay clear tap targets');}}
// regression: xgo autofill field standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo autofill field standard')<0||_h.indexOf(':where(input:-webkit-autofill')<0||_h.indexOf(':where(input:autofill')<0||_h.indexOf('-webkit-text-fill-color:currentColor')<0)throw new Error(_f+' must keep the autofill field rule so browser-filled fields stay readable in the dark theme');}}
// regression: xgo code tab-size standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo code tab-size standard')<0||_h.indexOf(':where(pre,code,textarea){-moz-tab-size:2;')<0||_h.indexOf('tab-size:2}')<0)throw new Error(_f+' must keep the code tab-size rule so indented code and notes stay readable on a phone instead of scrolling sideways');}}
// regression: xgo picture drag standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo picture drag standard')<0||_h.indexOf(':where(img){-webkit-user-drag:none;')<0||_h.indexOf('-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}')<0)throw new Error(_f+' must keep the picture drag rule so long presses and drags on pictures do not pop the phone callout or start a ghost image');}}
// regression: xgo readable text standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo readable text standard')<0||_h.indexOf(':where(small){font-size:max(.85em,12px)}')<0||_h.indexOf(':where(select){text-overflow:ellipsis}')<0)throw new Error(_f+' must keep the readable text rules so fine print stays readable and dropdown choices show an ellipsis when clipped');}}
// regression: xgo safari prefix standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('-webkit-hyphens:auto')<0)throw new Error(_f+' must keep the Safari -webkit- prefixes so hyphenation and glass blur work on iPhone');}}
// regression: xgo responsive image standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo responsive image standard')<0||_h.indexOf(':where(img,video){max-width:100%;height:auto;vertical-align:middle}')<0)throw new Error(_f+' must keep the responsive image rule so pictures fit their card without a baseline gap');}}
// regression: xgo hyphenation standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo hyphenation standard')<0||_h.indexOf('hyphens:auto')<0)throw new Error(_f+' must keep the hyphenation rule so long words break with a hyphen in narrow phone columns');}}
// regression: xgo home-screen status bar standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('apple-mobile-web-app-status-bar-style')<0)throw new Error('index.html must keep the home-screen status bar style so the iPhone status bar matches the dark page');}
// regression: xgo scroll-padding standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo scroll-padding standard')<0||_h.indexOf('scroll-padding-bottom:calc(110px + env(safe-area-inset-bottom))')<0)throw new Error('index.html must keep the scroll-padding rule so focus lands clear of the fixed bottom bar');}
// regression: xgo figure margin standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo figure margin standard')<0||_h.indexOf(':where(figure)')<0)throw new Error('index.html must keep the figure margin rule so pictures use the full card width on a phone');}
// regression: xgo media fit standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo media fit standard')<0||_h.indexOf(':where(img,svg,video,iframe)')<0||_h.indexOf('max-width:100%')<0)throw new Error('index.html must keep the media fit rule so pictures and diagrams fit the phone screen');}
// regression: xgo link underline standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo link underline standard')<0||_h.indexOf('text-underline-offset:.18em')<0)throw new Error('index.html must keep the link underline rule so underlines stay clear of descenders');}
// regression: xgo scrollbar-gutter standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo scrollbar-gutter standard')<0||_h.indexOf('scrollbar-gutter:stable')<0)throw new Error('index.html must keep the scrollbar-gutter rule so content does not jump sideways when the page grows');}
// regression: xgo print page-break standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo print page-break standard')<0||_h.indexOf('break-inside:avoid')<0||_h.indexOf('break-after:avoid')<0)throw new Error('index.html must keep the print page-break rule so printed plans do not split cards or strand headings');}
// regression: xgo colour-scheme standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo colour-scheme standard')<0||_h.indexOf(':root{color-scheme:')<0)throw new Error('index.html must keep the colour-scheme CSS rule so native controls match the page scheme');}
// regression: xgo print colour standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo print colour standard')<0||_h.indexOf('print-color-adjust:exact')<0)throw new Error('index.html must keep the print colour rule so printed badges and check boxes keep their colours');}
// regression: xgo heading wrap standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo heading wrap standard')<0||_h.indexOf('h1,h2,h3{text-wrap:balance}')<0||_h.indexOf('p,li{text-wrap:pretty}')<0)throw new Error('index.html must keep the heading wrap rule so headings do not leave an orphan word');}
// regression: xgo tabular numbers standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo tabular numbers standard')<0||_h.indexOf('body,input,select,textarea,button{')<0)throw new Error('index.html must keep the tabular numbers rule so changing digits do not jitter');}
// regression: xgo disabled control standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo disabled control standard')<0||_h.indexOf('button:disabled,input:disabled')<0)throw new Error('index.html must keep the disabled control rule so unusable controls look disabled');}
// regression: xgo control font standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo control font standard')<0||_h.indexOf(':where(button,input,select,textarea){font-family:inherit}')<0)throw new Error('index.html must keep the control font rule so buttons and fields use the page font, not the browser default UI font');}
// regression: xgo control tap-selection standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo control tap-selection standard')<0||_h.indexOf('-webkit-touch-callout:none')<0)throw new Error('index.html must keep the control tap-selection rule so phone taps do not select button labels or pop the long-press callout');}
// regression: xgo structured-data standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _m=_h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);if(!_m)throw new Error('index.html must keep its schema.org JSON-LD block');const _j=JSON.parse(_m[1]);if(_j['@type']!=='WebApplication'||!_j.name||!_j.description)throw new Error('JSON-LD must describe this WebApplication');}
// regression: friendly title-photo front screen (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');for(const _m of ['xgo-kids-front-screen','Start Play','AI-generated realistic picture — not a photograph','ages 8–15'])if(!_h.includes(_m))throw new Error('kids front screen guard missing: '+_m);}
// regression: xgo manifest standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('rel="manifest" href="manifest.webmanifest"')<0)throw new Error('index.html must link manifest.webmanifest (phone home-screen install)');const _m=JSON.parse(_fs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_m.name||!_m.short_name||_m.start_url!=='./index.html'||_m.display!=='standalone'||!Array.isArray(_m.icons)||!_m.icons.length||!_fs.existsSync(__dirname+'/'+_m.icons[0].src))throw new Error('manifest.webmanifest must name the app, start at ./index.html, display standalone and point at a real icon file');}
// regression: forced-colours/live-region standard (31 Dec 2026)
{ const _h=require('fs').readFileSync(__dirname+'/index.html','utf8');for(const _id of ['seqMsg','loopMsg','weatherMsg','varMsg','bugMsg','builderMsg','binMsg','resetMsg','questHintMsg'])if(!_h.includes('id="'+_id+'" aria-live="polite"'))throw new Error('aria-live guard: '+_id); }
// regression: home-screen icon standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('rel="apple-touch-icon"')){console.error('FAIL home-screen icon guard');process.exit(1);}}
// regression: selected state announced, not colour-only (selected-state batch 6 guard, 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!(_h.includes('data-page="home" class="on" aria-current="page"')&&_h.includes('data-bug="1" aria-pressed="false"')&&_h.includes('x.setAttribute("aria-pressed",String(+x.dataset.quest===id))')))throw new Error('selected-state batch 6 guard failed');}
// regression: no false 'no external links' claim — the Stripe subscription link is disclosed as the only external link (external-links claim pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _r=_fs.readFileSync(__dirname+'/README.md','utf8');const _ext=[...new Set([..._h.matchAll(/href=["'](https?:\/\/[^"']+)/g)].map(m=>m[1]))];if(_ext.length!==1||!_ext[0].startsWith('https://buy.stripe.com/'))throw new Error('external links changed: '+_ext.join(','));if(/no external links[.,)]/.test(_h)||_h.includes('no external links and'))throw new Error('absolute no-external-links claim is back in index.html');if(!_h.includes('only external link'))throw new Error('Stripe link not disclosed as only external link');if(_r.includes('no external links.')||_r.includes('no external links,'))throw new Error('absolute no-external-links claim is back in README.md');}
// regression: share-card tags / link names / en-AU locale (share-card pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('property="og:image"')||!_h.includes('property="og:image:alt"')||!_h.includes('name="twitter:image"'))throw new Error('share-card guard failed');}
// regression: selection/contrast CSS + honest colour scheme (contrast pass 30 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('::selection')||!_h.includes('prefers-contrast:more')||_h.includes('name="color-scheme" content="light dark"'))throw new Error('contrast/selection guard failed');}
{/* decorative icon guard: emoji/symbol icon spans beside text labels are aria-hidden so screen readers announce the label once, not the icon name too */const _diFs=require('fs');for(const _f of _diFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_diFs.readFileSync(__dirname+'/'+_f,'utf8');for(const _m of _h.matchAll(/<span class="(?:ic|ico|icon|emoji)(?: [^"]*)?"([^>]*)>/g)){if(!_m[1].includes('aria-hidden="true"'))throw new Error('decorative icon span not aria-hidden in '+_f);}}}
{const _kbFs=require('fs');for(const _f of _kbFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_kbFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.includes('interactive-widget=resizes-content'))throw new Error('phone keyboard viewport guard missing in '+_f);const _s=_h.replace(/data:[^"')\s]+/g,'data:');for(const _m of _s.matchAll(/([a-z-]+)\s*:\s*([^;{}]*?\d+(?:\.\d+)?vh[^;{}]*)(;|})/gi)){const _dvh=_m[2].trim().replace(/(\d+(?:\.\d+)?)vh/g,'$1dvh');if(!new RegExp('^\\s*'+_m[1]+'\\s*:\\s*'+_dvh.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(_s.slice(_m.index+_m[0].length)))throw new Error('vh declaration without dvh twin in '+_f+': '+_m[1]+':'+_m[2].trim());}}}
{const _osFs=require('fs');for(const _f of _osFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_osFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('overscroll-behavior-y:none'))throw new Error('pull-to-refresh guard missing in '+_f);if(!_h.includes('-webkit-tap-highlight-color:transparent'))throw new Error('tap-highlight guard missing in '+_f);}}
{const _taFs=require('fs');for(const _f of _taFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_taFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('touch-action:manipulation'))throw new Error('phone tap guard missing (double-tap zoom delay) in '+_f);if(!_h.includes('accent-color'))throw new Error('native-control accent colour missing in '+_f);}}
{const _sgFs=require('fs'),_sgPath=require('path');const _sgHtml=_sgFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_sgFs.readFileSync(_sgPath.join(__dirname,f),'utf8')).join('\n');const _sgMarkers=['x!==null&&x!==undefined',"typeof v==='object'&&!Array.isArray(v)","typeof s!=='object'",'_v.b.length===3','Array.isArray(v2.entries)'];if(!_sgMarkers.some(m=>_sgHtml.includes(m)))throw new Error('saved-data shape guard missing: wrong-shape localStorage must not crash startup');}
"use strict";
/* Xgo Coding Kids — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);

/* files */
["index.html", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon.webp", "README.md", "LICENSE", "PRIVACY.md", "CODEOWNERS", "CONTRIBUTING.md", "404.html", "BRANCH-PROTECTION.md", "CHANGELOG.md", "CODE_OF_CONDUCT.md", "manifest.webmanifest", "test.js", ".editorconfig", ".gitattributes", ".editorconfig", ".gitattributes", ".gitignore", "SECURITY.md", "SUPPORT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 23, "exactly 23 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@xgo-dotcom"), "codeowners");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").toLowerCase().includes("ask first"), "contributing ask first");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").includes("Xgo Coding Kids"), "contributing named for this app");

/* identity / style specs */
has("Xgo Coding Kids", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:15px", "15px phone font");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
ok((html.match(/data:image\/webp;base64,/g) || []).length >= 2, "icon embedded base64 x2 (favicon+watermark)");
has("prefers-reduced-motion", "reduced motion css");
has('matchMedia("(prefers-reduced-motion: reduce)")', "reduced motion js");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Xgo Coding Kids works diagram"', "diagram aria");
["Learn an idea","Snap blocks","Run program","Earn a star"].forEach(s => has(s, "diagram step " + s));
has("Honest caption", "diagram honest caption");
ok((html.match(/<svg /g) || []).length >= 4, "svg diagrams present (guide + 3 concepts)");

/* pages + rail */
["home","learn","builder","challenges","binary","quiz","stars","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function");
["learn","builder","challenges","binary","quiz","stars","home"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));

/* educational content */
has("What is coding?", "what is coding");
has("clear instructions", "coding definition");
has("Sequences — steps in order", "sequences heading");
has("Loops — repeat", "loops heading");
has("Conditions — if this, then that", "conditions heading");
has("Is it raining?", "condition diagram");
has("repeat 5 times", "loop diagram");
has("Algorithm", "algorithm explained");
has("Variable", "variable explained");
has("Debugging", "debugging explained");
has("spot", "bug game"); has("bugopt", "bug options wired");
has("Binary — how computers count", "binary heading");
has("16, 8, 4, 2, 1", "bit values explained");
has("00101", "binary example 5"); has("01010", "binary example 10");
has("A = 65", "letter codes explained");
["Star Steps","Corner Turn","Loop Lane","Around the Rock","Zigzag","Rocket Maze"]
  .forEach(s => has(s, "quest " + s));
has("Parent note", "parent note present");
ok((html.match(/Parent note/g) || []).length >= 2, "parent note on Start and Guide");

/* builder wiring: every control id referenced in JS */
["board","program","builderMsg","builderMode","runBtn","stepBtn","undoBtn","clearBtn","resetBtn",
 "newStarBtn","freeBtn","statBlocks","statRuns","statStarsGot","questGrid","questDetail",
 "bits","bitTotal","bitExplain","bitsClear","bitsAll","bitsCount","binTarget","binCheck","binNext","binMsg",
 "quizBox","quizRestart","starTotal","starRow","starBar","starText","starList","resetProgress","resetMsg",
 "homeStars","seqPlay","seqReset","seqMsg","loopPlay","loopReset","loopCount","loopMsg",
 "weatherRain","weatherSun","weatherMsg","varPlus","varReset","varMsg"].forEach(id => {
  has('id="' + id + '"', "control #" + id);
  ok(html.includes('$("#' + id + '")'), "js uses #" + id);
});
["move","left","right","repeat","say"].forEach(b => has('data-block="' + b + '"', "palette block " + b));
has("addEventListener", "event listeners");
ok((html.match(/addEventListener/g) || []).length >= 25, ">=25 listeners (every button works)");
has("localStorage", "stars saved locally");
has("xgoCodingKidsStars", "stars storage key");
has("function expand()", "repeat expansion fn");
has("function doStep", "step fn"); has("function loadQuest", "quest loader");
has("function renderQuiz", "quiz fn"); has("function drawBits", "bits fn");
has("function renderStars", "stars fn"); has("award(", "star awarding");

/* builder logic correctness (replicated) */
const SIZE = 6, DIRS = [[0,-1],[1,0],[0,1],[-1,0]];
function expand(program){
  const out = [];
  program.forEach((b,i)=>{
    if(b==="repeat"){const prev=out[out.length-1];if(prev){out.push({b:prev.b,src:i});out.push({b:prev.b,src:i})}}
    else out.push({b:b,src:i});
  });
  return out;
}
function simulate(program, start, goal, rocks){
  const pos = {...start};
  for(const step of expand(program)){
    if(step.b==="left") pos.dir=(pos.dir+3)%4;
    else if(step.b==="right") pos.dir=(pos.dir+1)%4;
    else if(step.b==="say") {}
    else {
      const nx=pos.x+DIRS[pos.dir][0], ny=pos.y+DIRS[pos.dir][1];
      if(nx<0||ny<0||nx>=SIZE||ny>=SIZE) return {ok:false,why:"edge",pos};
      if(rocks.includes(nx+","+ny)) return {ok:false,why:"rock",pos};
      pos.x=nx;pos.y=ny;
    }
  }
  return {ok:pos.x===goal.x&&pos.y===goal.y, why:"end", pos};
}
ok(expand(["move","repeat"]).length === 3, "move+repeat = 3 steps");
ok(expand(["repeat"]).length === 0, "repeat alone = no steps");
ok(expand(["move","move","repeat"]).length === 4, "repeat loops only previous block");
ok(expand(["left","repeat"]).every(s=>s.b==="left"), "repeat of turn turns thrice");
const M="move",L="left",R="right",RP="repeat";
ok(simulate([M,M,M],{x:0,y:5,dir:0},{x:0,y:2},[]).ok, "quest1 solution reaches star");
ok(simulate([M,RP],{x:0,y:5,dir:0},{x:0,y:2},[]).ok, "quest1 loop solution reaches star");
ok(simulate([M,M,L,M,M],{x:0,y:5,dir:1},{x:2,y:3},[]).ok, "quest2 solution reaches star");
ok(simulate([M,RP,M,M],{x:0,y:5,dir:0},{x:0,y:0},[]).ok, "quest3 solution reaches star");
ok(simulate([R,M,L,M,M,M,L,M],{x:1,y:5,dir:0},{x:1,y:2},["1,3"]).ok, "quest4 solution reaches star");
ok(simulate([M,M,L,M,M,R,M,M,L,M,M],{x:0,y:5,dir:1},{x:4,y:1},["1,3","3,4","5,3"]).ok, "quest5 solution reaches star");
ok(simulate([M,RP,M,M,R,M,RP,M,M],{x:0,y:5,dir:0},{x:5,y:0},["1,4","1,3","1,2","3,4","3,3","3,2"]).ok, "quest6 solution reaches star");
ok(!simulate([M,M],{x:0,y:5,dir:0},{x:0,y:2},[]).ok, "short program does not reach star");
ok(simulate([M,M,M],{x:1,y:5,dir:0},{x:1,y:2},["1,3"]).why === "rock", "rock bump detected");
ok(simulate([M,M,M,M,M,M],{x:0,y:5,dir:0},{x:0,y:0},[]).why === "edge", "edge bump detected");
ok(simulate([L],{x:0,y:5,dir:0},{x:0,y:5},[]).pos.dir === 3, "turn left from up faces left");
ok(simulate([R],{x:0,y:5,dir:0},{x:0,y:5},[]).pos.dir === 1, "turn right from up faces right");

/* binary correctness */
const BIT_VALUES=[16,8,4,2,1];
const binVal = bits => bits.reduce((s,b,i)=>s+b*BIT_VALUES[i],0);
ok(binVal([0,0,1,0,1]) === 5, "00101 = 5");
ok(binVal([0,1,0,1,0]) === 10, "01010 = 10");
ok(binVal([1,1,1,1,1]) === 31, "11111 = 31");
ok(binVal([0,0,0,0,0]) === 0, "00000 = 0");
[5,10,13,21,27].forEach(t => {
  ok(t>=0 && t<=31, "binary target " + t + " makeable with 5 bits");
  ok(binVal(BIT_VALUES.map(v=>(t&v)?1:0)) === t, "binary target " + t + " round-trips");
});
has("BIN_TARGETS=[5,10,13,21,27]", "binary targets in app");

/* quiz correctness */
const quizBlock = html.match(/const QUIZ=\[([\s\S]*?)\n\];/)[1];
ok((quizBlock.match(/\{q:/g)||[]).length === 8, "8 quiz questions");
ok((quizBlock.match(/why:/g)||[]).length === 8, "8 quiz explanations");
[...quizBlock.matchAll(/o:\[([^\]]+)\],a:(\d)/g)].forEach((m,i)=>{
  const opts = m[1].split('","').length;
  ok(opts === 3, "quiz q"+(i+1)+" has 3 options");
  ok(+m[2] >= 0 && +m[2] < 3, "quiz q"+(i+1)+" answer index valid");
});

/* kid safety: no chat, no external links in lessons (parent Stripe link only), no data collection */
has("no chat", "no chat stated"); has("no external links in the lessons", "no external links in lessons stated"); has("Stripe subscription link for parents", "parent Stripe link disclosed");
has("no personal data collection", "no personal data stated");
ok(!/https?:\/\//.test(html.replace(/https:\/\/(?:(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+|schema\.org)/g, "")), "zero external URLs in app except Stripe/PayPal subscription");
const paymentLinkRe = /^(?:https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+|https:\/\/schema\.org)$/;
const anchorTags = html.match(/<a\s[^>]*>/g) || [];
ok(html.includes('data-xgo-payment-provider="stripe"') && html.includes('data-xgo-payment-provider="paypal"'), "Stripe+PayPal subscription buttons present");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
hasnt("<iframe", "no iframe"); hasnt("getUserMedia", "no camera");
hasnt("fetch(", "no network fetch"); hasnt("XMLHttpRequest", "no xhr");
hasnt("geolocation", "no geolocation API");
hasnt("<input", "no text inputs collecting data");
hasnt("chat with", "no chat feature");
has("learning toy", "honest learning toy");
has("not a full coding course", "honest not a full course");
has("does not teach a real programming language", "honest language limit");
has("only moves inside this app", "honest robot limit");
["guaranteed","become a professional coder","real robot control","chat to other kids","sign up now"]
  .forEach(s => hasnt(s, "no fake claim: " + s));
ok(readme.includes("not a full coding course"), "readme honest course limit");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("By Joel Garland"), "readme byline");
ok(readme.includes("AI-generated illustration"), "readme icon label");
ok(readme.includes("No chat"), "readme kid safety");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true; try { new Function(script); } catch (e) { compiles = false; console.log(e.message); }
ok(compiles, "inline JS compiles");
ok(!html.includes("__ICON_B64__"), "icon placeholder replaced");
ok(html.length < 210000, "single file size sane (" + html.length + ")");

{const _ntFs=require('fs');const _ntHtml=_ntFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')).map(f=>_ntFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');const _ntLinks=_ntHtml.match(/<a\b[^>]*target=["']?_blank[^>]*>[\s\S]*?<\/a>/gi)||[];const _ntBad=_ntLinks.filter(a=>!/aria-label="[^"]*\(opens in a new tab\)"/i.test(a)&&!/new tab/i.test(a.replace(/<[^>]+>/g,' ')));if(_ntBad.length)throw new Error('new-tab links must announce (opens in a new tab): '+_ntBad.length);}
// Regression 30 Dec 2026: quiz correct answer was skewed to one position; options now shuffle for display only.
ok(html.includes('function xgoShuffledIndices')&&html.includes('quizOrder[i].map(j=>'),'quiz options shuffled on display, stable per attempt (regression 30 Dec)');
ok(html.includes("data-o=\"'+j+'\"")&&html.includes('quizAnswered[i]=+b.dataset.o')&&html.includes('quizOrder=null'),'quiz data-o keeps original index for grading; restart reshuffles');
// regression guards revived 1 Jan 2027: these checks were appended after the summary process.exit below and never ran; they now run before it
{const _iwFs=require('fs'),_iwPath=require('path');let _iwBad=0;for(const _f of _iwFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_iwFs.readFileSync(_iwPath.join(__dirname,_f),'utf8').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');for(const _m of _h.matchAll(/<img\b[^>]*>/gi)){const _t=_m[0];const _s=_t.match(/\bsrc="([^"]+)"/i)||_t.match(/\bsrc='([^']+)'/i);if(!_s)continue;if(/^https?:/i.test(_s[1]))continue;if(!/\bwidth="\d+"/i.test(_t)||!/\bheight="\d+"/i.test(_t))_iwBad++;}}if(_iwBad)throw new Error('static images need width+height so phones do not layout-shift while they load: '+_iwBad+' missing');}

{const _giFs=require('fs');const _gi=_giFs.readFileSync(__dirname+'/.gitignore','utf8').split(/\r?\n/).map(s=>s.trim());for(const _p of ['*.keystore','*.jks','key.properties','local.properties','*.aab','*.apk','.gradle/','__pycache__/','*.pyc'])if(!_gi.includes(_p))throw new Error('.gitignore must ignore '+_p+' (signing keys/local files must never be committed)');}

{const _hpFs=require('fs');const _hp=_hpFs.readFileSync(__dirname+'/index.html','utf8');if(_hp.includes('data-xgo-help')||_hp.includes('xgo-help-root'))throw new Error('support chat is webpage-only: no Xgo Help panel in package pages');}
// regression: xgo-hero-priority-guard (1 Jan 2027) first-screen hero/front-screen images must load eager with fetchpriority=high, never lazy
{const _fpFs=require('fs'),_fpPath=require('path');let _fpBad=0;for(const _f of _fpFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_fpFs.readFileSync(_fpPath.join(__dirname,_f),'utf8').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');for(const _m of _h.matchAll(/<img\b[^>]*>/gi)){const _t=_m[0];if(!/class="(?:xkf-bg|hero|heroimg)"/.test(_t))continue;if(!/loading="eager"/.test(_t)||!/fetchpriority="high"/.test(_t))_fpBad++;}}if(_fpBad)throw new Error('first-screen hero/front-screen images must load eager with fetchpriority=high, not lazy: '+_fpBad);}
// Ned-style front menu/pages 2 Jan 2027
ok(html.includes('data-xkf-page="options"')&&html.includes('data-xkf-page="settings"')&&html.includes('data-xkf-page="howto"'),'front Start/Options/Settings/How to Play');
ok(html.includes('id="page-options"')&&html.includes('id="page-settings"')&&html.includes('id="page-howto"'),'separate Options/Settings/Howto pages');
ok(html.includes('body{padding-left:0!important')&&html.includes('nav.rail{left:0;right:0;top:auto;bottom:0'),'no left rail, bottom nav');
ok(html.includes('.board{width:min(420px,100%)'),'board fits phone');
console.log(`\n${pass} passed, ${fail} failed`);
{const _swFs=require('fs');const _sw=_swFs.readFileSync(__dirname+'/sw.js','utf8');const _swIdx=_swFs.readFileSync(__dirname+'/index.html','utf8');if(!_sw.includes('xgo-coding-kids-v1000-3')||!_sw.includes('req.mode === "navigate"')||!_sw.includes('c.match(req, { ignoreSearch: true })')||!_sw.includes('startsWith(PREFIX)')||!_swIdx.includes('serviceWorker.register("sw.js",{updateViaCache:"none"})'))throw new Error('offline shell: sw.js, own-cache cleanup and registration required');}
{const _nfFs=require('fs');const _nf=_nfFs.readFileSync(__dirname+'/404.html','utf8');if(!_nf.includes('navigator.serviceWorker.register("sw.js",{updateViaCache:"none"})'))throw new Error('xgo 404 offline-shell standard: 404.html must register sw.js so a mistyped first visit still installs the offline shell');}
{const _suFs=require('fs');const _su=_suFs.readFileSync(__dirname+'/index.html','utf8');if(!_su.includes('register("sw.js",{updateViaCache:"none"})')||!_su.includes('visibilitychange')||!_su.includes('reg.update'))throw new Error('xgo sw update-check standard: index.html must register sw.js with updateViaCache none and re-check for updates when the installed app is brought back to the front, so upgrades reach buyers');}
process.exit(fail ? 1 : 0);
