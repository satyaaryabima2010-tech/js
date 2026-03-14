
let hargaAwal = 200000;       
let diskonUtama = 20;         
let isMember = true;          


let hargaSetelahDiskonUtama = hargaAwal - (hargaAwal * diskonUtama / 100);
let hargaAkhir;


if (isMember) {
    console.log("Diskon tambahan 10% diberikan. isMember == true");
    hargaAkhir = hargaSetelahDiskonUtama - (hargaSetelahDiskonUtama * 10 / 100);
} else {
    console.log("Diskon tambahan tidak diberikan. isMember == false");
    hargaAkhir = hargaSetelahDiskonUtama;
}

console.log("Harga awal: " + hargaAwal);
console.log("Diskon utama: " + diskonUtama + "%");
console.log("Harga setelah diskon utama: " + hargaSetelahDiskonUtama);
console.log("Harga akhir: " + hargaAkhir);