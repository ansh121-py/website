document.addEventListener("DOMContentLoaded", () => {
    fetch('nav-bar.html')
        .then(res => res.text())
        .then(data => document.getElementById("navbar").innerHTML = data);
    
    fetch("footer.html")
    .then(res => res.text())
    .then(data => document.getElementById("footer").innerHTML = data);
});