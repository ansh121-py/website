// Script to inject the navbar and the footer

// Run after loaded
document.addEventListener("DOMContentLoaded", () => {
    // Get the Navbar file and Inject it to the proper div
    fetch('nav-bar.html')
        .then(res => res.text())
        .then(data => {
            document.getElementById("navbar").innerHTML = data;

            const currentPath = window.location.pathname;
            const navLinks = document.querySelectorAll(".nav-links a");

            // Go through all links and see which one you are on and set is as active
            navLinks.forEach(link => {
                if (link.getAttribute("href") == currentPath){
                    link.classList.add("active")
                }
            });
        });

    // Get the Footer file and Inject it to the proper div
    fetch("footer.html")
        .then(res => res.text())
        .then(data => document.getElementById("footer").innerHTML = data);
});
    