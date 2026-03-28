let outer = document.querySelector("#outre-div");
let inner = document.querySelector("#inner-div");
let body = document.body;

let isOn = "light";

outer.addEventListener("click", () => {
    if(isOn === "light"){
        outer.style.background = "black";
        outer.style.border = "5px solid white";
        body.style.background = "black"
        inner.style.transform = "translateX(90px)";
        inner.style.backgroundImage = "url(/moon.png)";
        isOn = "dark";
    } else {
        outer.style.background = "white";
        outer.style.border = "5px solid black";
        body.style.background = "white";
        inner.style.transform = "translateX(0px)";
        inner.style.backgroundImage = "url(/sun.png)";
        isOn = "light";
    }
});