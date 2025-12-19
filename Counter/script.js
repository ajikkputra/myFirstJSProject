// document.getElementById("hitung_orang").innerText = 5

// inisialisasi variabel count ke 0
// mendengarkan klik pada tombol increment
// naikkan jumlah count setiap tombol di klik
// ubah hitung_orang di html untuk menampilkan jumlah count yang baru

let saveEL = document.getElementById("save-el");
let countEL = document.getElementById("hitung_orang");
let count = 0;

function increment(){
    count += 1;
    countEL.textContent = count;
}

function save(){

    // 2. buat variabel yang mengandung count dan dash ("12-13-10-3-5"), pakai concatenation
    // 3. render variabel di saveEL pakai innerText
    // jangan timpa content sebelumnya di p (makanya pakai concatenation)
    
    let countStr = count + " - ";
    saveEL.textContent += countStr; // use textContent instead of innerText
    countEL.textContent = 0;
    count = 0;
}