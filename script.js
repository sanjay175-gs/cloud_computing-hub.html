
function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    const status = document.getElementById("fileStatus");

    if (fileInput.files.length === 0) {
        status.textContent = "Please select a file first.";
        return;
    }

    const file = fileInput.files[0];

    status.textContent =
        "File selected: " + file.name +
        " | Size: " + (file.size / 1024).toFixed(2) + " KB";

    alert("File selected successfully!");
}
