function openPopup() {
    document.getElementById("overlay").style.display = "flex";
}

function submitForm() {
    let lokasi = document.getElementById("lokasi").value.trim();
    let hp = document.getElementById("hp").value.trim();
    let email = document.getElementById("email").value.trim();

    if (!lokasi || !hp || !email) {
        alert("Semua kolom wajib diisi!");
        return;
    }

    document.getElementById("popupForm").style.display = "none";
    document.getElementById("successMsg").style.display = "block";

    setTimeout(() => {
        document.getElementById("overlay").style.display = "none";
        document.getElementById("popupForm").style.display = "block";
        document.getElementById("successMsg").style.display = "none";

        document.getElementById("lokasi").value = "";
        document.getElementById("hp").value = "";
        document.getElementById("email").value = "";
    }, 2000);
}
