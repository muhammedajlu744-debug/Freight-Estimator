function calculate() {
  let L = document.getElementById("length").value;
  let W = document.getElementById("width").value;
  let H = document.getElementById("height").value;
  let weight = document.getElementById("weight").value;
  let pieces = document.getElementById("pieces").value;

  if (!L || !W || !H || !weight || !pieces) {
    alert("Please fill all fields.");
    return;
  }

  let cbm = (L * W * H * pieces) / 1000000;
  let volumetricWeight = cbm * 167;
  let actualWeight = weight * pieces;
  let chargeableWeight = Math.max(actualWeight, volumetricWeight);
  let suggestion = cbm >= 1 ? "Recommended: SEA Freight" : "Recommended: AIR Freight";

  document.getElementById("result").innerHTML = `
    <strong>CBM:</strong> ${cbm.toFixed(2)} m³ <br>
    <strong>Volumetric Weight:</strong> ${volumetricWeight.toFixed(2)} kg <br>
    <strong>Actual Weight:</strong> ${actualWeight} kg <br>
    <strong>Chargeable Weight:</strong> ${chargeableWeight.toFixed(2)} kg <br><br>
    <strong>${suggestion}</strong>
  `;
}
