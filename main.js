const asociados = [{"login": "bricafon", "turno": "DB", "procesos": ["Pick", "Pit", "Pack", "Rebin", "Dock"], "color": "dodgerblue"}, {"login": "islrica", "turno": "D5", "procesos": ["Pick", "Dock"], "color": "gold"}, {"login": "anorvpma", "turno": "DX", "procesos": ["Pick", "Dock"], "color": "tomato"}, {"login": "seguralm", "turno": "DB", "procesos": ["Pick", "Dock", "Trans"], "color": "violet"}, {"login": "ivzpauli", "turno": "DX", "procesos": ["Pick", "Dock"], "color": "limegreen"}, {"login": "isavargy", "turno": "D5", "procesos": ["Pick", "Dock"], "color": "orange"}, {"login": "pinedrol", "turno": "DX", "procesos": ["Dock", "Pick"], "color": "orchid"}, {"login": "gagibran", "turno": "DB", "procesos": ["Pick", "Pack", "Rebin", "Dock", "Capitan"], "color": "teal"}, {"login": "aedsonsa", "turno": "DB", "procesos": ["Pick", "Dock", "Capitan", "TDR"], "color": "darkred"}, {"login": "quirozzg", "turno": "DX", "procesos": ["Pick", "Pack", "Dock"], "color": "slateblue"}];
let asignaciones = JSON.parse(localStorage.getItem("asignaciones_hl2")) || {};
let currentDate = new Date();

const calendarEl = document.getElementById("calendar");
const popup = document.getElementById("popup");
const popupDate = document.getElementById("popupDate");
const assignedList = document.getElementById("assignedList");
const selectAssociate = document.getElementById("selectAssociate");
const addBtn = document.getElementById("addAssociateBtn");
const closeBtn = document.getElementById("closeBtn");

function renderCalendar() {
  calendarEl.innerHTML = "";
  const y = currentDate.getFullYear(), m = currentDate.getMonth();
  const firstDay = new Date(y,m,1).getDay();
  const daysInMonth = new Date(y,m+1,0).getDate();
  for(let i=0;i<firstDay;i++) calendarEl.appendChild(document.createElement("div"));
  for(let d=1; d<=daysInMonth; d++) {
    const dateKey = `${y}-${m+1}-${d}`;
    const cell = document.createElement("div");
    cell.classList.add("day-cell");
    cell.innerHTML = `<div class="day-number">${d}</div>`;
    // check Dock count
    const assigns = asignaciones[dateKey] || [];
    const dockCount = assigns.filter(a=>a.procesos.includes("Dock")).length;
    if(dockCount >=5) {
      cell.classList.add("alert");
    }
    cell.onclick = () => showPopup(dateKey);
    calendarEl.appendChild(cell);
  }
}

function showPopup(dateKey) {
  popup.classList.remove("hidden");
  popupDate.textContent = "Asignaciones " + dateKey;
  assignedList.innerHTML = "";
  (asignaciones[dateKey]||[]).forEach(a=> {
    const li = document.createElement("li");
    li.textContent = `${a.login} - Turno: ${a.turno} - Procesos: ${a.procesos.join(", ")}`;
    li.style.color = a.color;
    assignedList.appendChild(li);
  });
  selectAssociate.innerHTML = "";
  asociados.filter(a=>!(asignaciones[dateKey]||[]).some(x=>x.login===a.login))
    .forEach(a=> {
      const opt = document.createElement("option");
      opt.value = a.login;
      opt.textContent = a.login;
      selectAssociate.appendChild(opt);
    });
  addBtn.onclick = () => {
    const login = selectAssociate.value;
    if(!login) return;
    const a = asociados.find(x=>x.login===login);
    asignaciones[dateKey] = asignaciones[dateKey]||[];
    asignaciones[dateKey].push(a);
    localStorage.setItem("asignaciones_hl2", JSON.stringify(asignaciones));
    renderCalendar();
    showPopup(dateKey);
  };
}

closeBtn.onclick = () => popup.classList.add("hidden");
document.getElementById("prevMonth").onclick = () => { currentDate.setMonth(currentDate.getMonth()-1); renderCalendar(); };
document.getElementById("nextMonth").onclick = () => { currentDate.setMonth(currentDate.getMonth()+1); renderCalendar(); };
window.onload = renderCalendar;
