async function loadComponent(elementId, filePath, callback) {
    try {
        const response = await fetch(filePath); 
        if (response.ok) {
            const htmlContent = await response.text();
            document.getElementById(elementId).innerHTML = htmlContent;
            // RUN callback AFTER component loads
            if (callback) callback();
       
        } 
    }
    catch (error) {
        console.error(`Error loading component from ${filePath}:`, error);
    }   
}


document.addEventListener("DOMContentLoaded", function() {
    loadComponent("top", "/components/top.html");
    loadComponent("navbar","/components/navbar.html");
    loadComponent("header","/components/header.html");
    loadComponent("hero","/components/hero.html");
    loadComponent("structure","/components/structure.html");
    loadComponent("ward-president","/components/ward-president.html");
    loadComponent("notice","/components/notice.html");
    loadComponent("citizen","/components/citizen.html");
    loadComponent("forms-downloads","/components/forms-downloads.html");
    
    loadComponent("ward-profile","/components/ward-profile.html");
    loadComponent("video-gallery","/components/video-gallery.html");
    loadComponent("social-media","/components/social-media.html");
    loadComponent("footer","/components/footer.html");


})
