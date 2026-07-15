    const searchBox = document.getElementById('searchBox');
    const beerTable = document.getElementById('beerTable');
    const tableBody = document.getElementById('tableBody');
    const emptyMessage = document.getElementById('emptyMessage');
    
    const formModal = document.getElementById('formModal');
    const addBeerBtn = document.getElementById('addBeerBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const saveBtn = document.getElementById('saveBtn');
    const loading = document.getElementById("loading");

    function sendLog() {
      console.log("[Analytics] User interacted with Craft Brewery Taplist UI");
    }
 
    searchBox.addEventListener("keyup", function () {
    sendLog();
    loading.style.display = "block";

    beerTable.style.display = "none";
    emptyMessage.style.display = "none";

    setTimeout(() => {

        const filterText = searchBox.value.toLowerCase();
        const rows = tableBody.getElementsByTagName("tr");
        let foundAny = false;

        for (let i = 0; i < rows.length; i++) {

            const beerName = rows[i].cells[1].textContent.toLowerCase();
            const beerStyle = rows[i].cells[2].textContent.toLowerCase();
            if (beerName.includes(filterText) || beerStyle.includes(filterText)) {
                rows[i].style.display = "";
                foundAny = true;
            } 
            else {
                rows[i].style.display = "none";
            }
        }

        loading.style.display = "none";

        if (foundAny) {
            beerTable.style.display = "table";
            emptyMessage.style.display = "none";
        } 
        else {
            beerTable.style.display = "none";
            emptyMessage.style.display = "block";
        }
    }, 1000);   
});

    
    addBeerBtn.addEventListener('click', function() {
      formModal.style.display = "flex";
      sendLog();
    });

    cancelBtn.addEventListener('click', function() {
      formModal.style.display = "none";
      clearFormFields();
    });

    function clearFormFields() {
      document.getElementById('tapNum').value = "";
      document.getElementById('beerName').value = "";
      document.getElementById('beerStyle').value = "";
      document.getElementById('beerABV').value = "";
      document.getElementById('beerVol').value = "";
      
      const inputs = document.getElementsByClassName('form-input');
      for (let i = 0; i < inputs.length; i++) {
        inputs[i].style.borderColor = "#cccccc";
        inputs[i].style.backgroundColor = "#ffffff";
      }
    }

    // save button & unhappy
    saveBtn.addEventListener('click', function() {
      sendLog();

      const tapNumInput = document.getElementById('tapNum');
      const beerNameInput = document.getElementById('beerName');
      const beerStyleInput = document.getElementById('beerStyle');
      const beerABVInput = document.getElementById('beerABV');
      const beerVolInput = document.getElementById('beerVol');

      let formIsValid = true;

      const inputsList = [tapNumInput, beerNameInput, beerStyleInput, beerABVInput, beerVolInput];
      
      for (let i = 0; i < inputsList.length; i++) {
        if (inputsList[i].value.trim() === "") {
          inputsList[i].style.borderColor = "red";
          inputsList[i].style.backgroundColor = "#fff2f2";
          formIsValid = false;
        } else {
          inputsList[i].style.borderColor = "#cccccc";
          inputsList[i].style.backgroundColor = "#ffffff";
        }
      }

      if (formIsValid === false) {
        return;
      }

      const safeTap = tapNumInput.value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const safeName = beerNameInput.value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const safeStyle = beerStyleInput.value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const safeABV = beerABVInput.value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const safeVol = beerVolInput.value.replace(/</g, "&lt;").replace(/>/g, "&gt;");

      const newRow = document.createElement('tr');
      newRow.innerHTML = `
        <td>${safeTap}</td>
        <td>${safeName}</td>
        <td>${safeStyle}</td>
        <td>${safeABV}</td>
        <td>${safeVol}</td>
      `;

      tableBody.appendChild(newRow);
      formModal.style.display = "none";
      clearFormFields();
    });
