const data = {
    nama: "satya aryaima",
    alamat: "gebog",
    "nama panggilan": "satya",
}

const {nama, "nama panggilan": nickname, hobby = "tidur"} = data;

console.log(`nama saya ${data.nama}, biasa dipanggil ${data["nama panggilan"]},
    saya tinggal di ${data.alamat}`);

    

