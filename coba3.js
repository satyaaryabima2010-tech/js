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

async function cekKelayakanKTP() {
    let inputUmur = await tanya("Masukkan umur Anda: ");
    let umur = parseInt(inputUmur);

    if (isNaN(umur)) {
        console.log("Input tidak valid. Harus berupa angka.");
    } else if (umur >= 17) {
        console.log("✅ Anda layak membuat KTP.");
    } else {
        console.log("❌ Anda belum cukup umur untuk membuat KTP.");
    }

    rl.close();
}

cekKelayakanKTP();