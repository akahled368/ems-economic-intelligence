const data = [
  { period: "Jan", inflation: 105, unemployment: 7.8, trade: -2.1 },
  { period: "Feb", inflation: 108, unemployment: 7.7, trade: -1.8 },
  { period: "Mar", inflation: 110, unemployment: 7.6, trade: -1.5 },
  { period: "Apr", inflation: 113, unemployment: 7.5, trade: -1.2 },
  { period: "May", inflation: 116, unemployment: 7.4, trade: -1.0 },
  { period: "Jun", inflation: 119, unemployment: 7.3, trade: -0.8 }
];

const latest = data[data.length - 1];

document.getElementById("inflation").textContent = latest.inflation;
document.getElementById("unemployment").textContent =
  latest.unemployment + "%";
document.getElementById("trade").textContent =
  latest.trade + "B";

const chart = document.getElementById("chart");
const records = document.getElementById("records");

const maxValue = Math.max(...data.map(item => item.inflation));

data.forEach(item => {
  const bar = document.createElement("div");
  bar.className = "bar";
  bar.style.height = (item.inflation / maxValue * 100) + "%";

  const label = document.createElement("span");
  label.textContent = item.period;
  bar.appendChild(label);
  chart.appendChild(bar);

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${item.period}</td>
    <td>${item.inflation}</td>
    <td>${item.unemployment}%</td>
    <td>${item.trade}B</td>
  `;
  records.appendChild(row);
});