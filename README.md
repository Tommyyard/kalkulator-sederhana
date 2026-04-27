# Penjelasan Perubahan & Improvisasi Kalkulator

File ini jelaskan **setiap perubahan** dari kode asli (`index.html`, `style.css`, `main.js`) ke versi baru `kalkulator-improved.html` (1-file HTML). **Alasan ubah** + **kenapa pakai sintaks itu**.

## 1. HTML: Hapus 16 `onclick` → `data-key` + Event Delegation
**Asli:**
```html
<button onclick=\"inputNumber(1)\">1</button> <!-- Ulang 16x -->
```

**Baru:**
```html
<button class=\"btn-number\" data-key=\"7\">7</button>
<!-- + 1 listener: this.input.addEventListener('click', ...) -->
```

**Kenapa ubah?**
- **Repetisi**: 16 onclick susah maintain (ubah fungsi → edit 16 tempat). Rawan typo.
- **Modern**: Event delegation efisien (1 listener untuk semua tombol, pakai `e.target.dataset.key`).

**Kenapa sintaks ini?**
- `data-key`: Custom attribute standar HTML5, mudah akses via `dataset.key`.
- `matches('button')`: Cek target aman, hindari bubble ke child.

## 2. JS: Ganti `eval()` → Parser Manual `safeEval()`
**Asli:**
```js
display.value = eval(display.value); // Bahaya!
```

**Baru:**
```js
safeEval(expr) {
  const tokens = expr.match(/(\\d+\\.?\\d*|\\.\\d+|[+\\-*/])/g);
  // Hitung step-by-step: result += next, etc.
}
```

**Kenapa ubah?**
- **Keamanan**: `eval` jalankan JS apapun (e.g., `); alert('hack')`). Di web produksi = celah XSS.
- **Kontrol**: Parser manual handle precedence benar (+ - * /), validasi input.

**Kenapa sintaks ini?**
- `match(/regex/)`: Split expr jadi angka/op (akurat).
- Loop `while`: Handle multiple ops urut (e.g., 2+3*4 → 14). Simple, no lib eksternal.

## 3. JS: Tambah Keyboard Support
**Asli:** Hanya mouse.

**Baru:**
```js
document.addEventListener('keydown', (e) => {
  const key = e.key; // 'Enter' → '='
});
```

**Kenapa ubah?**
- **Aksesibilitas**: User keyboard/screen reader bisa pakai. Standar WCAG.
- **UX**: Cepat hitung tanpa mouse.

**Kenapa sintaks ini?**
- `keydown`: Tangkap semua key (global).
- Map `Enter='='`, `Escape='C'`: Intuitif, standar calculator app.

## 4. JS: Validasi Input & Class-based Structure
**Asli:** `display.value += number` (boleh \"55++\").

**Baru:**
```js
appendOperator(op) {
  if (this.currentInput.slice(-1) in ops) { // Ganti akhir
    this.currentInput += op;
  }
}
class Kalkulator { ... }
```

**Kenapa ubah?**
- **Prevent error**: Hindari ekspresi invalid → kalkulasi gagal.
- **Organisasi**: Class encapsulate state/logic (vs global funcs).

**Kenapa sintaks?**
- `slice(-1)`: Cek char terakhir cepat.
- `class`: ES6 modern, `this` aman.

## 5. CSS: Hover Khusus & Responsive
**Asli:** `button:hover { background: var(--btn-num); }` (ops sama angka).

**Baru:**
```css
.btn-operator:hover { background: var(--op-hover); } /* Orange cerah */
@media (max-width: 400px) { button { width: 55px; } }
```

**Kenapa ubah?**
- **Visual clarity**: Operator (× ÷) terlihat beda → user tahu ops.
- **Mobile**: Kalkulator di HP kecil bagus.

**Kenapa sintaks?**
- Class spesifik `.btn-operator`: Targeted, no override global.
- `@media`: Standar responsive tanpa JS.

## 6. Lainnya (Minor UX)
- **Right-align display**: `text-align: right` → Standar calculator.
- **Error netral**: \"Ekspresi Salah\" → Profesional, bukan joke.
- **ARIA**: `aria-live=\"polite\"` → Screen reader announce hasil.

## Keuntungan Keseluruhan
- **Ukuran**: 1 file ~200 baris (vs 3 file repetitif).
- **Performansi**: Delegation + class efisien.
- **Siap produksi**: Aman, accessible, cross-device.

Coba di browser & bandingkan! Jika ada pertanyaan spesifik, tanya.
