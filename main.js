// ============================================
// VARIABEL UTAMA
// ============================================

// Ambil elemen HTML yang kita butuhkan
var layar = document.getElementById('display');
var areaTombol = document.querySelector('.input');

// Menyimpan angka/ekspresi yang sedang diketik
var inputSekarang = '0';


// ============================================
// FUNGSI UTAMA: MEMULAI KALKULATOR
// ============================================

function mulaiKalkulator() {

    // Dengarkan klik pada semua tombol
    areaTombol.addEventListener('click', function(e) {
        // Cek apakah yang diklik adalah tombol
        if (e.target.matches('button')) {
            var tombol = e.target.dataset.key;
            prosesInput(tombol);
        }
    });

    // Dengarkan tombol keyboard
    document.addEventListener('keydown', function(e) {
        var tombol = e.key;

        // Hanya proses tombol yang relevan
        var bolehDiproses = adalahAngka(tombol)
            || tombol === '+'
            || tombol === '-'
            || tombol === '*'
            || tombol === '/'
            || tombol === '.'
            || tombol === 'Enter'
            || tombol === 'Escape'
            || tombol === 'Backspace';

        if (bolehDiproses) {
            // Terjemahkan tombol keyboard ke tombol kalkulator
            if (tombol === 'Enter') {
                prosesInput('=');
            } else if (tombol === 'Backspace') {
                prosesInput('C');
            } else {
                prosesInput(tombol);
            }
        }
    });

    // Tampilkan angka awal di layar
    layar.value = inputSekarang;
}


// ============================================
// FUNGSI: MEMPROSES SETIAP INPUT
// ============================================

function prosesInput(tombol) {
    if (adalahAngka(tombol) || tombol === '.') {
        tambahAngka(tombol);

    } else if (tombol === '+' || tombol === '-' || tombol === '*' || tombol === '/' || tombol === '÷') {
        // Ganti '÷' menjadi '/' sebelum disimpan
        var operator = (tombol === '÷') ? '/' : tombol;
        tambahOperator(operator);

    } else if (tombol === '=') {
        hitung();

    } else if (tombol === 'C') {
        hapusSemua();
    }
}


// ============================================
// FUNGSI: MENAMBAH ANGKA KE INPUT
// ============================================

function tambahAngka(angka) {
    // Jika layar masih '0' atau error, ganti langsung
    if (inputSekarang === '0' || inputSekarang === 'Ekspresi Salah') {
        inputSekarang = angka;
    } else {
        inputSekarang = inputSekarang + angka;
    }
    perbaruiLayar();
}


// ============================================
// FUNGSI: MENAMBAH OPERATOR (+, -, *, /)
// ============================================

function tambahOperator(op) {
    // Ambil karakter terakhir dari input
    var karakterTerakhir = inputSekarang[inputSekarang.length - 1];

    // Jika karakter terakhir sudah operator, ganti saja
    if (karakterTerakhir === '+' || karakterTerakhir === '-' || karakterTerakhir === '*' || karakterTerakhir === '/') {
        // Hapus operator lama, tambah operator baru
        inputSekarang = inputSekarang.slice(0, -1) + op;
    } else {
        inputSekarang = inputSekarang + op;
    }
    perbaruiLayar();
}


// ============================================
// FUNGSI: MENGHITUNG HASIL
// ============================================

function hitung() {
    try {
        // Ganti simbol '×' dan '÷' ke '*' dan '/'
        var ekspresi = inputSekarang.replace(/×/g, '*').replace(/÷/g, '/');

        // Hitung menggunakan parser aman (tanpa eval)
        var hasil = hitungAman(ekspresi);

        // Cek apakah hasilnya valid
        if (isNaN(hasil)) {
            inputSekarang = 'Ekspresi Salah';
        } else {
            // Potong maksimal 12 karakter agar tidak melebihi layar
            inputSekarang = hasil.toString().slice(0, 12);
        }
    } catch (error) {
        inputSekarang = 'Ekspresi Salah';
    }
    perbaruiLayar();
}


// ============================================
// FUNGSI: PARSER MATEMATIKA SEDERHANA
// (tanpa eval, lebih aman)
// ============================================

function hitungAman(ekspresi) {
    // Pecah ekspresi menjadi array angka dan operator
    // Contoh: "12+3*4" => ["12", "+", "3", "*", "4"]
    var token = ekspresi.match(/(\d+\.?\d*|\.?\d+|[+\-*/])/g);

    if (!token) {
        return NaN; // Tidak ada token yang valid
    }

    // Mulai dari angka pertama
    var hasil = parseFloat(token[0]);

    // Proses sisa token dua-dua: [operator, angka]
    var i = 1;
    while (i < token.length) {
        var op   = token[i];         // operator: +, -, *, /
        var next = parseFloat(token[i + 1]); // angka berikutnya

        // Jika angka berikutnya tidak valid, berhenti
        if (isNaN(next)) {
            break;
        }

        // Lakukan operasi sesuai operator
        if (op === '+') {
            hasil = hasil + next;
        } else if (op === '-') {
            hasil = hasil - next;
        } else if (op === '*') {
            hasil = hasil * next;
        } else if (op === '/') {
            hasil = hasil / next;
        }

        i = i + 2; // Loncat 2 posisi (lewati operator + angka)
    }

    return hasil;
}


// ============================================
// FUNGSI: HAPUS SEMUA (RESET)
// ============================================

function hapusSemua() {
    inputSekarang = '0';
    perbaruiLayar();
}


// ============================================
// FUNGSI PEMBANTU
// ============================================

// Cek apakah karakter adalah angka (0-9)
function adalahAngka(karakter) {
    return /\d/.test(karakter);
}

// Tampilkan inputSekarang ke layar kalkulator
function perbaruiLayar() {
    layar.value = inputSekarang;
}


// ============================================
// JALANKAN KALKULATOR
// ============================================

mulaiKalkulator();