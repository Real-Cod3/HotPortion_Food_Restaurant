const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".mobileSidebar");

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("show");

    if(sidebar.classList.contains("show")){

        menuBtn.classList.remove("fa-bars");
        menuBtn.classList.add("fa-times");

    }else{

        menuBtn.classList.remove("fa-times");
        menuBtn.classList.add("fa-bars");

    }

});


  /* =========================================
           INFINITE FOOD LOOP
        ========================================== */

        const foodBL = document.getElementById("foodBL");
        const foodContainer = foodBL.parentElement;


        /*
            ========================================
            CHANGE ONLY THIS VALUE TO CONTROL SPEED
            ========================================

            Pixels per second.

            50  = slow
            100 = medium
            150 = fast
        */

        const speed = 100;


        /*
            Store the original items.

            We clone these dynamically instead of
            manually writing duplicate HTML.
        */
        let originalItems = Array.from(
            foodBL.querySelectorAll(".FBLitems")
        );


        /*
            Width of ONE complete set of original items.
        */
        let originalWidth = 0;


        /*
            Current horizontal position.
        */
        let position = 0;


        /*
            Time tracking for requestAnimationFrame.
        */
        let lastTime = performance.now();


        /*
            ========================================
            CREATE THE REPEATING TRACK
            ========================================
        */

        function createLoop() {

            /*
                Remove previously-created clones.

                We only remove elements that JavaScript
                created, leaving the original HTML alone.
            */

            foodBL
                .querySelectorAll(".FBL-clone")
                .forEach(clone => clone.remove());


            /*
                Make sure our original items are still
                the original elements.
            */

            originalItems = Array.from(
                foodBL.querySelectorAll(
                    ".FBLitems:not(.FBL-clone)"
                )
            );


            /*
                Reset transform temporarily so we can
                measure the original content correctly.
            */

            foodBL.style.transform = "translate3d(0, 0, 0)";


            /*
                Measure the width of ONE complete set.

                scrollWidth includes the entire horizontal
                content even when it extends beyond the
                container.
            */

            originalWidth = foodBL.scrollWidth;


            /*
                Safety check.
            */

            if (originalWidth <= 0) {
                return;
            }


            /*
                Find out how many copies are required.

                We need enough copies to completely cover
                the visible container plus one additional
                complete set.

                This prevents empty space.
            */

            const containerWidth = foodContainer.clientWidth;

            const copiesNeeded =
                Math.ceil(containerWidth / originalWidth) + 1;


            /*
                We already have ONE original set.

                Create the remaining copies dynamically.
            */

            for (let copy = 1; copy < copiesNeeded; copy++) {

                originalItems.forEach(item => {

                    const clone = item.cloneNode(true);

                    /*
                        Mark this as a JavaScript-generated clone
                        so we can identify/remove it later.
                    */

                    clone.classList.add("FBL-clone");


                    /*
                        Accessibility:

                        Screen readers don't need to read the
                        same food item repeatedly.
                    */

                    clone.setAttribute(
                        "aria-hidden",
                        "true"
                    );


                    /*
                        Add the clone to the end of the track.
                    */

                    foodBL.appendChild(clone);

                });

            }


            /*
                Restore the current position.

                We use modulo so position always stays
                inside ONE original cycle.
            */

            position =
                ((position % originalWidth) + originalWidth)
                % originalWidth;


            /*
                Start at the correct position.
            */

            foodBL.style.transform =
                `translate3d(${-position}px, 0, 0)`;
        }


        /*
            ========================================
            ANIMATION
            ========================================
        */

        function animate(currentTime) {

            /*
                Calculate how much time has passed
                since the previous frame.
            */

            const deltaTime =
                (currentTime - lastTime) / 1000;


            lastTime = currentTime;


            /*
                Move the track.

                speed = pixels per second

                Example:

                speed = 100
                deltaTime = 0.016

                movement ≈ 1.6 pixels per frame
            */

            position += speed * deltaTime;


            /*
                Once ONE COMPLETE ORIGINAL SET has
                moved past the screen, reset to the
                beginning.

                Because the next set is identical,
                the user cannot see this reset.
            */

            if (originalWidth > 0) {

                position %= originalWidth;

            }


            /*
                translate3d() keeps the movement smooth
                and allows the browser to use GPU
                acceleration where available.
            */

            foodBL.style.transform =
                `translate3d(${-position}px, 0, 0)`;


            /*
                Continue forever.
            */

            requestAnimationFrame(animate);
        }


        /*
            ========================================
            HANDLE WINDOW RESIZE
            ========================================
        */

        let resizeFrame = null;

        window.addEventListener("resize", () => {

            /*
                Avoid rebuilding the loop dozens of times
                while the user is actively resizing.
            */

            if (resizeFrame) {
                cancelAnimationFrame(resizeFrame);
            }


            resizeFrame = requestAnimationFrame(() => {

                /*
                    Recalculate how many clones are needed
                    for the new screen width.
                */

                createLoop();

                resizeFrame = null;

            });

        });


        /*
            ========================================
            INITIALIZE
            ========================================
        */

        createLoop();


        /*
            Start the endless animation.
        */

        requestAnimationFrame(animate);

//         // Combo section Scroll

//         let scrollContainer = document.querySelector(".gallery");
// let backBtn = document.getElementById("backBtn")
// let nextBtn = document.getElementById("nextBtn")

// // scrollContainer.addEventListener("wheel", (evt) => {
// //     evt.preventDefault();
// //     scrollContainer.scrollLeft += evt.deltaY;
// // });

// nextBtn.addEventListener("click", ()=>{
//     scrollContainer.style.scrollBehavior = "smooth"
//     scrollContainer.scrollLeft -= 900
// });

// backBtn.addEventListener("click", ()=>{
//     scrollContainer.style.scrollBehavior = "smooth" 
//     scrollContainer.scrollLeft += 900
// });

/* =========================================================
   COMBO RESPONSIVE CAROUSEL
   ========================================================= */

const scrollContainer = document.querySelector(".gallery");

const backBtn = document.getElementById("backBtn");

const nextBtn = document.getElementById("nextBtn");


/* COMBO RESPONSIVE CAROUSEL */

function getComboWidth() {

    const comboSlide = scrollContainer.querySelector(".gallery > div");

    return comboSlide.offsetWidth;

}


/* COMBO RESPONSIVE CAROUSEL
   LEFT ARROW
*/

nextBtn.addEventListener("click", () => {

    const comboWidth = getComboWidth();

    scrollContainer.scrollBy({
        left: -comboWidth,
        behavior: "smooth"
    });

});


/* COMBO RESPONSIVE CAROUSEL
   RIGHT ARROW
*/

backBtn.addEventListener("click", () => {

    const comboWidth = getComboWidth();

    scrollContainer.scrollBy({
        left: comboWidth,
        behavior: "smooth"
    });

});