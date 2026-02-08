let subjects = [];
let scores = [];

function addGrade() {
  let s = document.getElementById("subj").value.trim();
  let v = document.getElementById("score").value.trim();

  let num = Number(v);

  if (s === "" || v === "" || Number.isNaN(num) || num < 0 || num > 100) {
    alert("Enter subject and score (0-100)");
    return;
  }

  subjects.push(s);
  scores.push(num);

  document.getElementById("subj").value = "";
  document.getElementById("score").value = "";

  render();
}

function deleteGrade(i) {
  subjects.splice(i, 1);
  scores.splice(i, 1);
  render();
}

function clearAll() {
  subjects = [];
  scores = [];
  render();
}

function render() {
  // Render list
  let html = "";
  for (let i = 0; i < subjects.length; i++) {
    html +=
      '<div class="item">' +
        '<div><strong>' + subjects[i] + '</strong> — ' + scores[i] + '</div>' +
        '<button onclick="deleteGrade(' + i + ')">Delete</button>' +
      '</div>';
  }
  document.getElementById("grades").innerHTML = html;

  // If empty
  if (scores.length === 0) {
    document.getElementById("avg").innerHTML = "-";
    document.getElementById("failed").innerHTML = "-";
    document.getElementById("best").innerHTML = "-";
    document.getElementById("worst").innerHTML = "-";
    document.getElementById("fill").style.width = "0%";

    let rec = document.getElementById("rec");
    rec.className = "rec";
    rec.innerHTML = "Recommendation: -";
    return;
  }

  // Calculate stats
  let sum = 0;
  let max = scores[0], min = scores[0];
  let maxI = 0, minI = 0;
  let failed = 0;

  for (let i = 0; i < scores.length; i++) {
    sum += scores[i];

    if (scores[i] > max) { max = scores[i]; maxI = i; }
    if (scores[i] < min) { min = scores[i]; minI = i; }

    if (scores[i] < 50) failed++;
  }

  let avg = sum / scores.length;

  document.getElementById("avg").innerHTML = avg.toFixed(1);
  document.getElementById("failed").innerHTML = failed;
  document.getElementById("best").innerHTML = subjects[maxI] + " (" + max + ")";
  document.getElementById("worst").innerHTML = subjects[minI] + " (" + min + ")";

  // Progress bar
  document.getElementById("fill").style.width = avg + "%";

  // Recommendation
  let rec = document.getElementById("rec");
  rec.className = "rec";

  if (avg < 60) {
    rec.className = "rec red";
    rec.innerHTML = "Recommendation: Need to improve basics (avg < 60).";
  } else if (avg < 80) {
    rec.className = "rec orange";
    rec.innerHTML = "Recommendation: Good, but can be better (60–79).";
  } else {
    rec.className = "rec green";
    rec.innerHTML = "Recommendation: Excellent (80+).";
  }
}

// Initial render
render();