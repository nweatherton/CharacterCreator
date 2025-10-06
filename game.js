document.addEventListener("DOMContentLoaded", () => {
    const leftBtn1 = document.getElementById("leftbtn1");
    const leftBtn2 = document.getElementById("leftbtn2");
    const leftBtn3 = document.getElementById("leftbtn3");
    const rightBtn1 = document.getElementById("rightbtn1");
    const rightBtn2 = document.getElementById("rightbtn2");
    const rightBtn3 = document.getElementById("rightbtn3");
    const headImage = document.getElementById("head");
    const topImage = document.getElementById("top");
    const bottomImage = document.getElementById("bottom");

    const nameArray = ["casual", "pool", "fancy", "winter"];
    let currentHead = 0;
    let currentTop = 0;
    let currentBottom = 0;

    function changeClothing(name, bodypiece) {
        if (bodypiece === "head") {
            headImage.src = `${name}Head.png`;
        } else if (bodypiece === "top") {
            topImage.src = `${name}Top.png`;
        } else if (bodypiece === "bottom") {
            bottomImage.src = `${name}Bottom.png`;
        } else {
            console.log("changeClothing function error with bodypiece name");
        }
    }

    // Left Button events
    leftBtn1.addEventListener("click", () => {
        if (currentHead !== 0) {
            currentHead--;
            changeClothing(nameArray[currentHead], "head");
        }
        updateButtonStates();
    });
    leftBtn2.addEventListener("click", () => {
        if (currentTop !== 0) {
            currentTop--;
            changeClothing(nameArray[currentTop], "top");
        }
        updateButtonStates();
    });
    leftBtn3.addEventListener("click", () => {
        if (currentBottom !== 0) {
            currentBottom--;
            changeClothing(nameArray[currentBottom], "bottom");
        }
        updateButtonStates();
    });

    // Right Button events
    rightBtn1.addEventListener("click", () => {
        if (currentHead < nameArray.length - 1) {
            currentHead++;
            changeClothing(nameArray[currentHead], "head");
        }
        updateButtonStates();
    });
    rightBtn2.addEventListener("click", () => {
        if (currentTop < nameArray.length - 1) {
            currentTop++;
            changeClothing(nameArray[currentTop], "top");
        }
        updateButtonStates();
    });
    rightBtn3.addEventListener("click", () => {
        if (currentBottom < nameArray.length - 1) {
            currentBottom++;
            changeClothing(nameArray[currentBottom], "bottom");
        }
        updateButtonStates();
    });

    function updateButtonStates() {
        // Head
        leftBtn1.style.backgroundColor  = currentHead === 0 ? "lightgray" : "gray";
        leftBtn1.style.opacity          = currentHead === 0 ? "50%" : "100%";
        rightBtn1.style.backgroundColor = currentHead === nameArray.length - 1 ? "lightgray" : "gray";
        rightBtn1.style.opacity         = currentHead === nameArray.length - 1 ? "50%" : "100%";

        // Top
        leftBtn2.style.backgroundColor  = currentTop === 0 ? "lightgray" : "gray";
        leftBtn2.style.opacity          = currentTop === 0 ? "50%" : "100%";
        rightBtn2.style.backgroundColor = currentTop === nameArray.length - 1 ? "lightgray" : "gray";
        rightBtn2.style.opacity         = currentTop === nameArray.length - 1 ? "50%" : "100%";

        // Bottom
        leftBtn3.style.backgroundColor  = currentBottom === 0 ? "lightgray" : "gray";
        leftBtn3.style.opacity          = currentBottom === 0 ? "50%" : "100%";
        rightBtn3.style.backgroundColor = currentBottom === nameArray.length - 1 ? "lightgray" : "gray";
        rightBtn3.style.opacity         = currentBottom === nameArray.length - 1 ? "50%" : "100%";
    }
    updateButtonStates();
    changeClothing(nameArray[currentHead], "head");
    changeClothing(nameArray[currentTop], "top");
    changeClothing(nameArray[currentBottom], "bottom");

});