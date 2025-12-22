function createInputs() {
  let n = +document.getElementById("processCount").value;
  let div = document.getElementById("processInputs");
  div.innerHTML = "";

  for (let i = 1; i <= n; i++) {
    div.innerHTML += `
      <div class="row">
        <b>P${i}</b>
        <input type="number" id="a${i}" placeholder="Arrival">
        <input type="number" id="b${i}" placeholder="Burst">
        <input type="number" id="p${i}" placeholder="Priority">
      </div>
    `;
  }
}

function simulate() {
  let n = +document.getElementById("processCount").value;
  let algo = document.getElementById("algorithm").value;
  let quantum = 2;

  let errorMsg = document.getElementById("errorMsg");
  errorMsg.style.display = "none";

  let processes = [];

  for (let i = 1; i <= n; i++) {
    let a = document.getElementById(`a${i}`);
    let b = document.getElementById(`b${i}`);
    let p = document.getElementById(`p${i}`);

    if (a.value === "" || b.value === "" || p.value === "") {
      errorMsg.innerText = "⚠️ Please fill all process values";
      errorMsg.style.display = "block";
      return;
    }

    processes.push({
      id: `P${i}`,
      arrival: +a.value,
      burst: +b.value,
      priority: +p.value,
      remaining: +b.value,
      completion: 0,
      added: false
    });
  }

  let time = 0;
  let completed = 0;
  let gantt = [];
  let queue = [];

  while (completed < n) {

    // Add arrived processes to queue
    processes.forEach(p => {
      if (p.arrival <= time && !p.added) {
        queue.push(p);
        p.added = true;
      }
    });

    if (queue.length === 0) {
      time++;
      continue;
    }

    let current;

    if (algo === "RR") {
      current = queue.shift();
    } else {
      let ready = processes.filter(p => p.arrival <= time && p.remaining > 0);
      if (algo === "FCFS") current = ready[0];
      else if (algo === "SJF_NP") current = ready.sort((a,b)=>a.burst-b.burst)[0];
      else if (algo === "SJF_P") current = ready.sort((a,b)=>a.remaining-b.remaining)[0];
      else if (algo === "PRIORITY_NP") current = ready.sort((a,b)=>a.priority-b.priority)[0];
      else current = ready.sort((a,b)=>a.priority-b.priority)[0];
    }

    let exec;
    if (algo === "RR") exec = Math.min(quantum, current.remaining);
    else if (algo === "SJF_P" || algo === "PRIORITY_P") exec = 1;
    else exec = current.remaining;

    gantt.push({ id: current.id, start: time, end: time + exec });

    time += exec;
    current.remaining -= exec;

    if (current.remaining === 0) {
      current.completion = time;
      completed++;
    } else if (algo === "RR") {
      queue.push(current);
    }
  }

  drawGantt(gantt);
  showResults(processes, time);
}

function drawGantt(gantt) {
  let div = document.getElementById("ganttChart");
  div.innerHTML = "";

  gantt.forEach((g, i) => {
    let block = document.createElement("div");
    block.className = "gantt-block";
    block.innerHTML = `<div>${g.id}</div><div>${g.start}-${g.end}</div>`;
    div.appendChild(block);
  });
}

function showResults(processes, totalTime) {
  let tbody = document.querySelector("#resultTable tbody");
  tbody.innerHTML = "";

  let wt = 0, tat = 0;

  processes.forEach(p => {
    let t = p.completion - p.arrival;
    let w = t - p.burst;
    wt += w;
    tat += t;

    tbody.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.arrival}</td>
        <td>${p.burst}</td>
        <td>${p.priority}</td>
        <td>${p.completion}</td>
        <td>${t}</td>
        <td>${w}</td>
      </tr>
    `;
  });

  document.getElementById("totalTime").innerText = `Total Time: ${totalTime}`;
  document.getElementById("avgWT").innerText = `Avg Waiting: ${(wt/processes.length).toFixed(2)}`;
  document.getElementById("avgTAT").innerText = `Avg Turnaround: ${(tat/processes.length).toFixed(2)}`;
}

window.onload = createInputs;