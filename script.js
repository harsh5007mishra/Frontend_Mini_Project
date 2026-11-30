let foodItems = document.querySelectorAll(".food");

let billBtn = document.getElementById("billBtn");

let billSection = document.getElementById("billSection");

let billItems = document.getElementById("billItems");

let totalBill = document.getElementById("totalBill");

let currentDate = document.getElementById("currentDate");

let billDate = document.getElementById("billDate");

let printBtn = document.getElementById("printBtn");

let today = new Date();

currentDate.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

billBtn.addEventListener("click", function() {

    let total = 0;

    billItems.innerHTML = "";

    let selectedItems = [];

    foodItems.forEach(function(item) {

        if (item.checked) {

            let name = item.dataset.name;

            let price = Number(item.dataset.price);

            total = total + price;

            selectedItems.push({
                name: name,
                price: price
            });
        }
    });

    if (selectedItems.length === 0) {

        alert("Please select at least one food item!");

        billSection.style.display = "none";

        return;
    }

    selectedItems.forEach(function(food) {

        let div = document.createElement("div");

        div.className = "bill-item";

        div.innerHTML = `
            <span>${food.name}</span>
            <span>₹${food.price}</span>
        `;

        billItems.appendChild(div);

    });

    totalBill.textContent = total;

    billDate.textContent = today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    billSection.style.display = "block";

    billSection.scrollIntoView({
        behavior: "smooth"
    });

});

printBtn.addEventListener("click", function() {

    window.print();

});