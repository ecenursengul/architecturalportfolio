
window.navigateTo = function(url) {
    window.location.href = url;
};

document.addEventListener("DOMContentLoaded", () => {
    
    
    const blocks = document.querySelectorAll(".matrix-block");
    if (blocks.length > 0) {
        blocks.forEach(block => {
            block.addEventListener("mouseenter", () => {
                blocks.forEach(b => b.classList.remove("expanded"));
                block.classList.add("expanded");
            });
        });
    }

    
    const filterClips = document.querySelectorAll(".filter-clip");
    const galleryCards = document.querySelectorAll(".gallery-card, .gallery-item");

    if (filterClips.length > 0) {
        filterClips.forEach(clip => {
            clip.addEventListener("click", () => {
                filterClips.forEach(c => c.classList.remove("active"));
                clip.classList.add("active");

                const targetCategory = clip.getAttribute("data-filter");

                galleryCards.forEach(card => {
                    const cardCategory = card.getAttribute("data-category");
                    if (targetCategory === "all" || cardCategory === targetCategory) {
                        card.style.display = "flex";
                        if (card.classList.contains("gallery-item")) {
                            card.style.display = "block"; 
                        }
                        setTimeout(() => {
                            card.style.opacity = "1";
                            card.style.transform = "scale(1)";
                        }, 50);
                    } else {
                        card.style.opacity = "0";
                        card.style.transform = "scale(0.95)";
                        setTimeout(() => { card.style.display = "none"; }, 200);
                    }
                });
            });
        });
    }


    const lightbox = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    
    
    const galleryImages = document.querySelectorAll(".gallery-item img, .gallery-card img");

    if (galleryImages.length > 0 && lightbox && lightboxImg) {
        galleryImages.forEach(img => {
            img.style.cursor = "zoom-in"; 
            
            img.addEventListener("click", (e) => {
                e.stopPropagation(); 
                lightbox.classList.add("show");
                lightboxImg.src = img.src;
                
                
                const parent = img.parentElement;
                const captionText = parent.querySelector(".image-caption") || parent.querySelector(".card-caption");
                
                if (captionText && lightboxCaption) {
                    lightboxCaption.textContent = captionText.textContent;
                } else if (lightboxCaption) {
                    lightboxCaption.textContent = img.alt || "Blueprint Sheet";
                }
            });
        });

        
        lightbox.addEventListener("click", () => {
            lightbox.classList.remove("show");
        });
    }
});