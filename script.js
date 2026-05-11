let patients = [];

function addPatient() {

  const name = document.getElementById("patientName").value;
  const age = document.getElementById("patientAge").value;
  const status = document.getElementById("patientStatus").value;

  if (name === "" || age === "") {
    alert("Please fill all fields");
    return;
  }

  const patient = {
    name: name,
    age: age,
    status: status
  };

  patients.push(patient);

  displayPatients();

  // Clear Inputs
  document.getElementById("patientName").value = "";
  document.getElementById("patientAge").value = "";
}

function displayPatients() {

  const patientList = document.getElementById("patientList");

  patientList.innerHTML = "";

  patients.forEach((patient, index) => {

    let statusClass = "";

    if (patient.status === "Stable") {
      statusClass = "stable";
    }
    else if (patient.status === "Critical") {
      statusClass = "critical";
    }
    else {
      statusClass = "observation";
    }

    patientList.innerHTML += `
      <tr>
        <td>${patient.name}</td>
        <td>${patient.age}</td>
        <td class="${statusClass}">${patient.status}</td>
        <td>
          <button class="delete-btn" onclick="deletePatient(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

function deletePatient(index) {

  patients.splice(index, 1);

  displayPatients();
}

/* Search Function */

function searchPatient() {

  const searchValue = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  const rows = document.querySelectorAll("#patientList tr");

  rows.forEach((row) => {

    const patientName = row.children[0]
      .textContent
      .toLowerCase();

    if (patientName.includes(searchValue)) {
      row.style.display = "";
    } 
    
    else {
      row.style.display = "none";
    }

  });
}