
function luasPersegi(s) {
    return s * s;
}

function luasSegitiga(alas, tinggi) {
    return 0.5 * alas * tinggi;
}

function luasPersegiPanjang(panjang, lebar) {
    return panjang * lebar;
}

function volumeKubus(rusuk) {
    return rusuk * rusuk * rusuk;
}

function volumeSilinder(r, t) {
    return Math.PI * r * r * t;
}

function volumePrismaSegitiga(alas, tinggiAlas, tinggiPrisma) {
    let luasAlas = 0.5 * alas * tinggiAlas;
    return luasAlas * tinggiPrisma;
}

function volumeLimasSegitiga(alas, tinggiAlas, tinggiLimas) {
    let luasAlas = 0.5 * alas * tinggiAlas;
    return (1 / 3) * luasAlas * tinggiLimas;
}

function luasLimasSegiempat(sisi, tinggiSisiTegak) {
    let luasAlas = sisi * sisi;
    let luasSisiTegak = 2 * sisi * tinggiSisiTegak;
    return luasAlas + luasSisiTegak;
}


function main() {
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

    let pilihan = parseInt(prompt(menu + "\nMasukkan pilihan (1-8):"));
    let hasil = 0;

    switch (pilihan) {
        case 1:
            let s = parseFloat(prompt("Masukkan panjang sisi (cm):"));
            hasil = luasPersegi(s);
            break;

        case 2:
            let alas = parseFloat(prompt("Masukkan alas (cm):"));
            let tinggiSeg = parseFloat(prompt("Masukkan tinggi (cm):"));
            hasil = luasSegitiga(alas, tinggiSeg);
            break;

        case 3:
            let panjang = parseFloat(prompt("Masukkan panjang (cm):"));
            let lebar = parseFloat(prompt("Masukkan lebar (cm):"));
            hasil = luasPersegiPanjang(panjang, lebar);
            break;

        case 4:
            let rusuk = parseFloat(prompt("Masukkan panjang rusuk (cm):"));
            hasil = volumeKubus(rusuk);
            break;

        case 5:
            let r = parseFloat(prompt("Masukkan jari-jari (cm):"));
            let tSil = parseFloat(prompt("Masukkan tinggi (cm):"));
            hasil = volumeSilinder(r, tSil);
            break;

        case 6:
            let alasPr = parseFloat(prompt("Masukkan alas segitiga (cm):"));
            let tinggiAlasPr = parseFloat(prompt("Masukkan tinggi segitiga (cm):"));
            let tinggiPrisma = parseFloat(prompt("Masukkan tinggi prisma (cm):"));
            hasil = volumePrismaSegitiga(alasPr, tinggiAlasPr, tinggiPrisma);
            break;

        case 7:
            let alasLi = parseFloat(prompt("Masukkan alas segitiga (cm):"));
            let tinggiAlasLi = parseFloat(prompt("Masukkan tinggi segitiga (cm):"));
            let tinggiLimas = parseFloat(prompt("Masukkan tinggi limas (cm):"));
            hasil = volumeLimasSegitiga(alasLi, tinggiAlasLi, tinggiLimas);
            break;

        case 8:
            let sisi = parseFloat(prompt("Masukkan panjang sisi alas (cm):"));
            let tinggiTegak = parseFloat(prompt("Masukkan tinggi sisi tegak (cm):"));
            hasil = luasLimasSegiempat(sisi, tinggiTegak);
            break;

        default:
            alert("Pilihan tidak valid! Masukkan angka 1-8.");
            return;
    }

    alert("Hasilnya adalah = " + Math.floor(hasil));
}


main();
