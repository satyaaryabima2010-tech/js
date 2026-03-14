const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function tanya(pertanyaan) {
    return new Promise((resolve) => {
        rl.question(pertanyaan, (jawaban) => {
            resolve(jawaban);
        });
    });
}

async function main() {
    let menu =
    `Pilihlah bangun yang Anda inginkan:
    1. Persegi
    2. Segitiga
    3. Persegi Panjang
    4. Kubus
    5. Silinder
    6. Prisma Segitiga
    7. Limas Segitiga
    8. Limas Segiempat`;

    let pilihan = parseInt(await tanya(menu + "\nMasukkan pilihan (1-8): "));
    let hasil = 0;

    switch (pilihan) {
        case 1:
            let s = parseFloat(await tanya("Masukkan panjang sisi (cm): "));
            hasil = luasPersegi(s);
            break;

        case 2:
            let alas = parseFloat(await tanya("Masukkan alas (cm): "));
            let tinggiSeg = parseFloat(await tanya("Masukkan tinggi (cm): "));
            hasil = luasSegitiga(alas, tinggiSeg);
            break;

        // Tambahkan case lainnya sesuai kebutuhan
    }

    console.log("Hasil perhitungan: " + hasil + " cm²");
    rl.close();
}

// Contoh fungsi
function luasPersegi(s) {
    return s * s;
}

function luasSegitiga(alas, tinggi) {
    return 0.5 * alas * tinggi;
}

main();