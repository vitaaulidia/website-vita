// Mengambil elemen form, input, dan tempat pesan error
const formPesan = document.querySelector(".form-pesan");
const inputNama = document.querySelector("#nama");
const inputEmail = document.querySelector("#email");
const inputPesan = document.querySelector("#pesan-teks");

const errorNama = document.querySelector("#error-nama");
const errorEmail = document.querySelector("#error-email");
const errorPesan = document.querySelector("#error-pesan");

// Event saat tombol "Kirim Pesan" diklik
formPesan.addEventListener("submit", function (event) {
    // Mencegah halaman me-reload
    event.preventDefault();

    // Hapus pesan error lama sebelum dicek ulang
    errorNama.textContent = "";
    errorEmail.textContent = "";
    errorPesan.textContent = "";

    let isValid = true;

    const namaValue = inputNama.value.trim();
    const emailValue = inputEmail.value.trim();
    const pesanValue = inputPesan.value.trim();

    // 1. Cek Nama
    if (namaValue === "") {
        errorNama.textContent = "Nama lengkap wajib diisi!";
        isValid = false;
    }

    // 2. Cek Email
    if (emailValue === "") {
        errorEmail.textContent = "Email wajib diisi!";
        isValid = false;
    } else if (!emailValue.includes("@")) {
        errorEmail.textContent = "Email tidak valid (harus mengandung karakter @)!";
        isValid = false;
    }

    // 3. Cek Pesan
    if (pesanValue === "") {
        errorPesan.textContent = "Pesan wajib diisi!";
        isValid = false;
    } else if (pesanValue.length < 10) {
        errorPesan.textContent = "Pesan minimal harus 10 karakter!";
        isValid = false;
    }

    // Jika semua valid
    if (isValid) {
        alert("Pesan berhasil dikirim! Terima kasih sudah menghubungi Vita.");
        formPesan.reset();
    }
});

// Event tambahan (nilai plus): validasi langsung saat pindah dari kolom Email
inputEmail.addEventListener("change", function () {
    const emailValue = inputEmail.value.trim();
    if (emailValue === "") {
        errorEmail.textContent = "Email wajib diisi!";
    } else if (!emailValue.includes("@")) {
        errorEmail.textContent = "Email tidak valid (harus mengandung karakter @)!";
    } else {
        errorEmail.textContent = "";
    }
});

// Hapus pesan error saat tombol "Batal" diklik
formPesan.addEventListener("reset", function () {
    errorNama.textContent = "";
    errorEmail.textContent = "";
    errorPesan.textContent = "";
});