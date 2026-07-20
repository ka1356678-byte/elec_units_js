function calculateBill(units) {

    let bill;

    if (units <= 100) {
        bill = units * 15;
    }
    else if (units <= 200) {
        bill = (100 * 15) + ((units - 100) * 20);
    }
    else {
        bill = (100 * 15) + (100 * 20) + ((units - 200) * 30);
    }

    return bill;
}


function showBill() {

    let units = Number(document.getElementById("units").value);

    let totalBill = calculateBill(units);

    document.getElementById("result").innerHTML =
    "Units: " + units + "<br>Electricity Bill: Rs. " + totalBill;
}