function openpage() {
    let level=document.getElementById("category").value;
    console.log(level);
    if(level=="basic"){
        window.location.href="./basic.html";
    }
    else if (level === "intermediate") {
    window.location.href = "intermediate.html";
     }
    else if(level=="advance"){
        window.location.href="./advance.html"
    }
}