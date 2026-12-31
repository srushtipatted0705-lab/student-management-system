
function addStudent() {
    let name = document.getElementById("name").value;
    let usn = document.getElementById("usn").value;

    if (name === "" || usn === "") {
        alert("Please enter all details");
        return;
    }

    let list = document.getElementById("studentList");
    let item = document.createElement("li");

    item.textContent = name + " - " + usn;
    list.appendChild(item);

    document.getElementById("name").value = "";
    document.getElementById("usn").value = "";
}
