/**
 * Help JS code which sets up the flag when the page is scrolled.
 * 
 * @author Jiri Hynek
 */

/**
 * the flag
 */
let scrolled = false;

window.addEventListener("load", () => {

    let navigation = document.querySelector("nav");
    let offsetTop = navigation.offsetTop;

    let checkScroll = () => {
        if(window.scrollY >= offsetTop) {
            if(!scrolled) {
                document.body.classList.toggle("scrolled");
                scrolled = true;
            }
        } else {
            if(scrolled === true) {
                document.body.classList.toggle("scrolled");
                scrolled = false;
            }
        }
    }

    // initial check when the page is loaded (refresh in scrolled state)
    checkScroll();

    window.addEventListener("scroll", () => {
        checkScroll();
    })
});