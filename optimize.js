/* ===================================================================
   CSS / JS küçültücü (güvenli, kaynak dosyalara dokunmaz)
   Çalıştırma:  node optimize.js
   Üretir:  css/style.min.css , js/main.min.js
=================================================================== */
const fs = require('fs');
const path = require('path');
const R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const W = (f, c) => { fs.writeFileSync(path.join(__dirname, f), c, 'utf8'); console.log('✓ ' + f + '  (' + c.length + ' bayt)'); };

/* ---- CSS: yorumları sil, boşlukları sadeleştir (string'ler tek boşluklu, güvenli) ---- */
let css = R('css/style.css')
  .replace(/\/\*[\s\S]*?\*\//g, '')      // /* ... */ yorumlar
  .replace(/\s+/g, ' ')                  // tüm boşluk/newline -> tek boşluk
  .replace(/\s*([{}:;,>])\s*/g, '$1')    // ayırıcılar etrafındaki boşluk
  .replace(/;}/g, '}')                   // gereksiz son ;
  .trim();
W('css/style.min.css', css);

/* ---- JS: yalnızca /* *​/ blok yorumları + satır başı girintileri (string'ler korunur) ---- */
let js = R('js/main.js')
  .replace(/\/\*[\s\S]*?\*\//g, '')      // blok yorumlar
  .split('\n')
  .map(l => l.replace(/^\s+/, ''))       // satır başı girinti
  .filter(l => l.trim() !== '')          // boş satırlar
  .join('\n');
W('js/main.min.js', js);
