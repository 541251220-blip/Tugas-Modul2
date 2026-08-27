function cekRegister() {
    let nama = document.getElementById("nama").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let konfirmasiPassword = document.getElementById("konfirmasi-password").value;
    let kelas = document.getElementById("kelas").value;

    if (nama === "" && username === "" && password === "" && konfirmasiPassword === "" && kelas === "") {
        alert("Data harus diisi!");
    } else if (nama === "") {
        alert("Nama harus diisi!");
    } else if (username === "") {
        alert("Username harus diisi!");
    } else if (password === "") {
        alert("Password harus diisi!");
    } else if (konfirmasiPassword === "") {
        alert("Konfirmasi password harus diisi!");
    } else if (password !== konfirmasiPassword) {
        alert("Password dan konfirmasi password tidak sama!");
    } else if (password.length < 8) {
        alert("Password minimal 8 karakter!");
    } else if (kelas === "") {
        alert("Silakan pilih kelas!");
    } else {
        alert("Data registrasi valid!");
    }
}