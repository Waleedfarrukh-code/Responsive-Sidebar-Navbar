const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

// Add event listener to the hamburger menu
menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');  // Toggle the visibility of the sidebar

});
menuIcon.addEventListener("click", function (event) {
    if (event.target === menuIcon) {
        console.log( "clicked on menu icon");
        menuIcon.classList.toggle("modleoff");
    }
});
