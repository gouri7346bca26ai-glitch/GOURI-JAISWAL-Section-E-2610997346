
function calculateBill() {

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid name!");
        return;
    }

    let purchaseAmount = parseFloat(
        prompt("Enter your purchase amount:")
    );

    if (isNaN(purchaseAmount) || purchaseAmount < 0) {
        alert("Please enter a valid purchase amount!");
        return;
    }


    let isPremium = confirm(
        "Are you a Premium Member?"
    );

    let discountAmount = 0;

    let membershipStatus = isPremium ? "Premium" : "Regular";

    let couponCode = null;

    let extraDiscount;

    let customerDetails = {
        name: customerName,
        membership: membershipStatus
    };

    let shoppingItems = [
        "Clothing",
        "Electronics",
        "Accessories"
    ];


    let eligible = purchaseAmount >= 2000;

    let premiumEligible = isPremium && eligible;


    let discountRate = purchaseAmount >= 2000
        ? (isPremium ? 0.20 : 0.10)
        : 0;


    discountAmount = purchaseAmount * discountRate;


    let finalAmount = purchaseAmount;

    finalAmount -= discountAmount;


    discountAmount += 0;

    console.log("Customer Details:", customerDetails);
    console.log("Shopping Items:", shoppingItems);
    console.log("Coupon Code:", couponCode);
    console.log("Extra Discount:", extraDiscount);
    console.log("Premium Eligible:", premiumEligible);


    document.getElementById("result").style.display = "block";

    document.getElementById("customer").innerHTML =
        "Customer Name: " + customerDetails.name;

    document.getElementById("purchase").innerHTML =
        "Purchase Amount: ₹" + purchaseAmount.toFixed(2);

    document.getElementById("membership").innerHTML =
        "Membership: " + membershipStatus;

    document.getElementById("discount").innerHTML =
        "Discount Received: ₹" + discountAmount.toFixed(2);

    document.getElementById("finalAmount").innerHTML =
        "Final Payable Amount: ₹" + finalAmount.toFixed(2);

    alert(
        "SHOPPING BILL SUMMARY\n\n" +
        "Customer Name: " + customerName +
        "\nPurchase Amount: ₹" + purchaseAmount.toFixed(2) +
        "\nMembership: " + membershipStatus +
        "\nDiscount Received: ₹" + discountAmount.toFixed(2) +
        "\nFinal Payable Amount: ₹" + finalAmount.toFixed(2)
    );

}
