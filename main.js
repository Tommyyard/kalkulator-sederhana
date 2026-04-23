

function inputNumber(number) {
    display.value = display.value + number;
    console.log(display.value)
}

function hapus() {
    display.value = "";
}

function hasil() {
    try {
        display.value = eval(display.value);
    }

    catch {
        display.value = "anda negro dan anda salah";
        
    }
}
