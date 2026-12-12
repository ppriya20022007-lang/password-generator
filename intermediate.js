function generatepassword() {

    let keyword = document.getElementById("keyword").value.trim();

    let numbers = "0123456789";
    let symbols = "@#$&*!";

    let words = ["hello", "good",
        "MOON", "STAR", "ROSE", "BLUE",
        "TIGER", "APPLE", "RIVER", "SUNNY",
        "DREAM", "MANGO", "PLANET", "FLOWER",
        "SILVER", "CHERRY", "FOREST",
        "RAINBOW", "FREEDOM", "MORNING",
        "SUNSHINE", "MOUNTAIN", "BUTTERFLY"
    ];

    function randomchar(str) {
        let arr = new Uint32Array(1);
        crypto.getRandomValues(arr);
        return str[arr[0] % str.length];
    }

    function randomword(length) {
        let available = words.filter(w => w.length === length);
        return available[
            Math.floor(Math.random() * available.length)
        ];
    }

    let name = keyword.replace(/[^a-zA-Z]/g, "").slice(0, 6);

    let password = "";

    if (name !== "") {

        name = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

        let remaining = 10 - name.length;

        password = name +
            randomword(remaining) +
            randomchar(numbers) +
            randomchar(symbols);

    } 
    else {

        password = randomword(5) +
            randomword(5) +
            randomchar(numbers) +
            randomchar(symbols);
    }

    document.getElementById("password").value = password;
}

window.onload = generatepassword;
