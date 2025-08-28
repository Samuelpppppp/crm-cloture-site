let currentMode = 'select';
function showPanel(id) {
  document.querySelectorAll('.panel').forEach(p => p.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}
function setMode(mode) {
  currentMode = mode;
  document.getElementById('modeLabel').textContent = 'Mode: ' + mode;
}
function addClient() {
  const name = document.getElementById('clientName').value;
  const address = document.getElementById('clientAddress').value;
  const phone = document.getElementById('clientPhone').value;
  const li = document.createElement('li');
  li.textContent = `${name} - ${address} - ${phone}`;
  document.getElementById('clientsList').appendChild(li);
  const option = document.createElement('option');
  option.textContent = name;
  document.getElementById('projectClient').appendChild(option);
}
function addProject() {
  const name = document.getElementById('projectName').value;
  const client = document.getElementById('projectClient').value;
  const li = document.createElement('li');
  li.textContent = `${name} (Client: ${client})`;
  document.getElementById('projectsList').appendChild(li);
}
function addInventory() {
  const name = document.getElementById('itemName').value;
  const qty = document.getElementById('itemQty').value;
  const li = document.createElement('li');
  li.textContent = `${name} - Quantité: ${qty}`;
  document.getElementById('inventoryList').appendChild(li);
}
function addEmployee() {
  const name = document.getElementById('employeeName').value;
  const role = document.getElementById('employeeRole').value;
  const li = document.createElement('li');
  li.textContent = `${name} - Rôle: ${role}`;
  document.getElementById('employeesList').appendChild(li);
}
function clearPlan() {
  document.getElementById('svg').innerHTML = '';
}
function exportPlan() {
  const svgContent = document.getElementById('svg').innerHTML;
  const blob = new Blob([svgContent], {type: 'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'plan.json';
  a.click();
}
