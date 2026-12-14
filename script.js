// Initialize EmailJS
(function(){

    emailjs.init("EGcsE6G9KJNyN5s3t");

})();


// Quote Form Submission

document
.getElementById("quote-form")
.addEventListener("submit", function(event){

    event.preventDefault();


    emailjs.sendForm(

        "service_u0ax7rw",

        "template_k1j0hwm",

        this

    )

    .then(function(){

        alert("Your quote request has been sent successfully!");

        document
        .getElementById("quote-form")
        .reset();


    }, function(error){

        alert("Failed to send request. Please try again.");

        console.log("EmailJS Error:", error);

    });


});
// ================= MOBILE NAVIGATION (HAMBURGER) =================

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

function closeMobileMenu(){
    if(navToggle){
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
    }
    if(navLinks){
        navLinks.classList.remove("open");
    }
}

if(navToggle && navLinks){

    navToggle.addEventListener("click", function(event){

        event.stopPropagation();

        const isOpen = navLinks.classList.toggle("open");

        navToggle.classList.toggle("active", isOpen);

        navToggle.setAttribute("aria-expanded", String(isOpen));

    });

    // Close the menu when a link is clicked
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });

    // Close the menu when clicking outside the nav
    document.addEventListener("click", function(event){

        const nav = document.querySelector("nav");

        if(nav && !nav.contains(event.target)){

            closeMobileMenu();

        }

    });

}


// ================= OPEN QUOTE FORM =================

const openQuoteBtn =
document.getElementById("open-quote-form");

const quoteForm =
document.getElementById("quote-form");

const closeQuoteBtn =
document.getElementById("close-quote-form");


function openQuoteForm(){

    quoteForm.classList.add("open");

    openQuoteBtn.style.display = "none";

}


function closeQuoteForm(){

    quoteForm.classList.remove("open");

    openQuoteBtn.style.display = "";

    // Return to the Request a Quote section
    document
    .getElementById("quote")
    .scrollIntoView({ behavior: "smooth", block: "start" });

}


if(openQuoteBtn){

    openQuoteBtn.addEventListener("click", openQuoteForm);

}


if(closeQuoteBtn){

    closeQuoteBtn.addEventListener("click", closeQuoteForm);

}


// Auto-open the form when landing directly on #quote
if(window.location.hash === "#quote"){

    openQuoteForm();

}


// Auto-open the form when navigating to #quote via anchor links
window.addEventListener("hashchange", function(){

    if(window.location.hash === "#quote"){

        openQuoteForm();

    }

});


// Ensure the form always opens when any "Request Quote" link is clicked
document.querySelectorAll('a[href="#quote"]').forEach(link => {

    link.addEventListener("click", openQuoteForm);

});


// ================= PORTFOLIO GALLERY BUTTONS =================


const galleryButtons = document.querySelectorAll(".gallery-btn");


galleryButtons.forEach(button => {


    button.addEventListener("click", function(){


        const galleryName = this.dataset.gallery;


        if(galleryName === "electrical"){

            window.location.href = "gallery.html?category=electrical";

        }


        else if(galleryName === "renovations"){

            window.location.href = "gallery.html?category=renovations";

        }


        else if(galleryName === "carpentry"){

            window.location.href = "gallery.html?category=carpentry";

        }


        else if(galleryName === "exterior"){

            window.location.href = "gallery.html?category=exterior";

        }


        else if(galleryName === "specialized"){

            window.location.href = "gallery.html?category=specialized";

        }


    });


});