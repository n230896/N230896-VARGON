
let count = 0;

function addCart() {
    count = count + 1;
    document.getElementById("count").innerHTML = count;
    alert("Product Added to Cart");
}

function contactForm() {
    alert("Thank you for contacting VARGON!");
    return false;
}
