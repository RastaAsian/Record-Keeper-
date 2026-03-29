const input = document.getElementById("recordInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("recordList");

let records = JSON.parse(localStorage.getItem("records")) || [];

function renderRecords() {
    list.innerHTML = "";
    records.forEach((record, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${record}
            <button class="delete-btn" onclick="deleteRecord(${index})">✖</button>
        `;
        list.appendChild(li);
    });
}

function addRecord() {
    const value = input.value.trim();
    if (!value) return;

    records.push(value);
    localStorage.setItem("records", JSON.stringify(records));
    input.value = "";
    renderRecords();
}

function deleteRecord(index) {
    records.splice(index, 1);
    localStorage.setItem("records", JSON.stringify(records));
    renderRecords();
}

function clearRecords() {
    records = [];
    localStorage.setItem("records", JSON.stringify(records));
    renderRecords();
}

addBtn.addEventListener("click", addRecord);
clearBtn.addEventListener("click", clearRecords);

renderRecords();
