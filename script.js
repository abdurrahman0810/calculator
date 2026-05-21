function nomor(angka) {
  let layar = document.getElementById("display_calculator");
  let isiSekarang = layar.value;

  if (isiSekarang === "0") {
    layar.value = angka;
  } else {
    layar.value = isiSekarang + angka;
  }
}

function bagi(simbol) {
  let layar = document.getElementById("display_calculator");
  let isiSekarang = layar.value;

  layar.value = isiSekarang + simbol;
}

function kali() {
  let layar = document.getElementById("display_calculator");
  let isiSekarang = layar.value;

  layar.value = isiSekarang + "*";
}

function kurang() {
  let layar = document.getElementById("display_calculator");
  let isiSekarang = layar.value;

  layar.value = isiSekarang + "-";
}

function tambah() {
  let layar = document.getElementById("display_calculator");
  let isiSekarang = layar.value;

  layar.value = isiSekarang + "+";
}

function remove() {
  let layar = document.getElementById("display_calculator");
  let isiSekarang = layar.value;

  let isiBaru = isiSekarang.slice(0, -1);

  if (isiBaru === "") {
    layar.value = "0";
  } else {
    layar.value = isiBaru;
  }
}

function delete_all() {
  let layar = document.getElementById("display_calculator");

  layar.value = "0";
}

function equals() {
  let layar = document.getElementById("display_calculator");
  let isiLayar = layar.value;

  console.log("Isi layar:", isiLayar);

  let cariOperator = isiLayar.match(/[+\-*\/]/);

  let operator = cariOperator[0];
  console.log("Operator ditemukan:", operator);

  let bagian = isiLayar.split(operator);
  console.log("Bagian:", bagian);

  let angka1 = Number(bagian[0]);
  let angka2 = Number(bagian[1]);
  console.log("Angka 1:", angka1);
  console.log("Angka 2:", angka2);

  let hasil = 0;

  if (operator === "+") {
    hasil = angka1 + angka2;
  } else if (operator === "-") {
    hasil = angka1 - angka2;
  } else if (operator === "*") {
    hasil = angka1 * angka2;
  } else if (operator === "/") {
    // Jaga-jaga kalau dibagi 0
    if (angka2 === 0) {
      layar.value = "Error";
      return;
    }
    hasil = angka1 / angka2;
  }

  console.log("Hasil:", hasil);

  layar.value = hasil;
}


