// Function to calculate electricity bill
function calculateBill(units) {

    let bill = 0;

    // 1 to 100 units
    if (units <= 100) {

        bill = units * 15;

    }

    // 101 to 200 units
    else if (units <= 200) {

        bill = units * 20;

    }

    // Above 200 units
    else {

        bill = units * 30;

    }

    return bill;
}

// Function to display result
function showBill() {

    let units = Number(document.getElementById("units").value);

    let totalBill = calculateBill(units);

    document.getElementById("result").innerHTML =
        "Units: " + units +
        "<br>Total Bill: Rs. " + totalBill;

}