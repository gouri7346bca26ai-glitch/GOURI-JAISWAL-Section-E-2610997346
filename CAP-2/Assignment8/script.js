let foodItems = [
    { id: 101, name: "Pizza", price: 250, available: true },
    { id: 102, name: "Burger", price: 150, available: true },
    { id: 103, name: "Pasta", price: 180, available: true },
    { id: 104, name: "Sandwich", price: 120, available: true },
    { id: 105, name: "Cake", price: 220, available: true }
];


let foodPrice = 250;                    
let foodName = "Pizza";                
let isAvailable = true;                
let deliveryCharge = null;              
let deliveryNote;                       

let restaurantDetails = {              
    name: "Foodie Corner",
    city: "India"
};

let foodNames = ["Pizza", "Burger", "Pasta"]; // Array

console.log("Number:", foodPrice);
console.log("String:", foodName);
console.log("Boolean:", isAvailable);
console.log("Null:", deliveryCharge);
console.log("Undefined:", deliveryNote);
console.log("Object:", restaurantDetails);
console.log("Array:", foodNames);



let availableItems = foodItems.filter(function(item) {
    return item.available === true;
});

let availableNames = availableItems.map(function(item) {
    return item.name;
});

console.log("Available Food Names:", availableNames);



let lowPriceItems = foodItems.filter(function(item) {
    return item.price < 200;
});

console.log("Food Items Below Rs. 200:", lowPriceItems);



console.log("Food Names and Prices:");

availableItems.forEach(function(item) {
    console.log(item.name + " - Rs. " + item.price);
});



let menuTotal = foodItems.reduce(function(total, item) {
    return total + item.price;
}, 0);

console.log("Total Value of Food Menu:", menuTotal);


function placeOrder() {


    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    let itemID = Number(prompt("Enter Food Item ID (101 to 105):"));

    let quantity = Number(prompt("Enter the quantity:"));


    let isMember = confirm("Are you a registered member?");



    let selectedFood = foodItems.find(function(item) {
        return item.id === itemID;
    });

    console.log("Selected Food Item:", selectedFood);



    if (selectedFood === undefined) {
        alert("Invalid Food Item ID!");
        return;
    }

    if (selectedFood.available === false) {
        alert("Sorry! This food item is not available.");
        return;
    }

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        alert("Please enter a valid quantity.");
        return;
    }


    let orderAmount = 0;

    orderAmount += selectedFood.price * quantity;

    console.log("Order Amount:", orderAmount);


    let isEligible = isMember && orderAmount >= 500;

    console.log("Registered Member:", isMember);
    console.log("Order Amount is Rs. 500 or More:", orderAmount >= 500);
    console.log("Eligible as a Member:", isEligible);


    let discount = orderAmount >= 500
        ? (isMember ? orderAmount * 0.15 : orderAmount * 0.05)
        : 0;

    console.log("Discount:", discount);


    let finalAmount = orderAmount - discount;

    console.log("Final Payable Amount:", finalAmount);


    let billSummary =
        "========== FOODIE CORNER ==========\n\n" +
        "Customer Name: " + customerName + "\n" +
        "Food Item: " + selectedFood.name + "\n" +
        "Item ID: " + selectedFood.id + "\n" +
        "Price: Rs. " + selectedFood.price + "\n" +
        "Quantity: " + quantity + "\n" +
        "Total Amount: Rs. " + orderAmount + "\n" +
        "Discount: Rs. " + discount.toFixed(2) + "\n" +
        "Final Payable Amount: Rs. " + finalAmount.toFixed(2) +
        "\n\nThank you for ordering!";

    alert(billSummary);


    let output = document.getElementById("output");

    output.innerHTML =

        "<div class='result-card'>" +
        "<h3>Customer Details</h3>" +
        "<p>Name: " + customerName + "</p>" +
        "<p>Food Item: " + selectedFood.name + "</p>" +
        "<p>Item ID: " + selectedFood.id + "</p>" +
        "<p>Quantity: " + quantity + "</p>" +
        "</div>" +

        "<div class='result-card'>" +
        "<h3>Billing Details</h3>" +
        "<p>Price: Rs. " + selectedFood.price + "</p>" +
        "<p>Total Amount: Rs. " + orderAmount + "</p>" +
        "<p>Discount: Rs. " + discount.toFixed(2) + "</p>" +
        "</div>" +

        "<div class='final-amount'>" +
        "<h3>Final Payable Amount</h3>" +
        "<p>Rs. " + finalAmount.toFixed(2) + "</p>" +
        "</div>";

    document.getElementById("result").style.display = "block";
}
