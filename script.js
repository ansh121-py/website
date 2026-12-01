// Script to inject the navbar and the footer

// Run after loaded
document.addEventListener("DOMContentLoaded", () => {
    // Get the Navbar file and Inject it to the proper div
    fetch('nav-bar.html')
        .then(res => res.text())
        .then(data => document.getElementById("navbar").innerHTML = data);

    // Get the Footer file and Inject it to the proper div
    fetch("footer.html")
        .then(res => res.text())
        .then(data => document.getElementById("footer").innerHTML = data);
});
    