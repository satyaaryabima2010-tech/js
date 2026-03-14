
const data = {
    hoby: "Bermain Musik",
    alatmusik: "Drum dan gitar",
    "drummer favorit": "Tyo nugros",
}

const {mama, "drummer favorit": tyonugros, hoby = "Bermain Musik"} = data;

console.log(`Hobi sayaa ${data.hoby}, alat musik saya ${data.alatmusik},
    drummer favorit saya ${data["drummer favorit"]}`);
