
function generatepassword() {

    let keyword = document.getElementById("keyword").value.trim();
    let length = Number(document.getElementById("length").value);

    // Validate length
    if (!Number.isInteger(length) || length < 8 || length > 30) {
        alert("Enter password length between 8 and 30");
        return;
    }

    let numbers = "0123456789";
    let symbols = "@#$&*!";

    let words = [
        "Moon", "Star", "Rose", "Tiger",
        "Apple", "River", "Sunny", "Dream",
        "Mango", "Flower", "Forest", "Cherry",
        "Silver", "Planet", "Sunshine"
    ];

    function randomchar(str) {
        let arr = new Uint32Array(1);
        crypto.getRandomValues(arr);
        return str[arr[0] % str.length];
    }

    function randomword() {
        let arr = new Uint32Array(1);
        crypto.getRandomValues(arr);
        return words[arr[0] % words.length];
    }

    // User input
    let name = keyword.replace(/[^a-zA-Z]/g, "");

    name = name.charAt(0).toUpperCase() +
           name.slice(1).toLowerCase();

    // Keep name within limit
    name = name.slice(0, Math.min(6, length - 2));

    let password = name;

    // Generate meaningful words
    while (password.length < length - 2) {
        password += randomword();
    }

    // Set exact length
    password = password.slice(0, length - 2);

    // Add number and special character
    password += randomchar(numbers);
    password += randomchar(symbols);

    document.getElementById("password").value = password;
}

window.onload = generatepassword;
