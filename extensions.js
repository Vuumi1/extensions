




let ulExtensions = document.querySelectorAll(".extensions ul li");
let jsonData = fetch('data.json').then((dataObject) => {
    return dataObject.json()
}).then((data) => {
    for (let i = 0; i < data.length; i++) {
        let extension = document.createElement("div");
        extension.classList.add("extension");

        let extensionHeader = document.createElement("div");
        extensionHeader.classList.add("extension-header");

        let img = document.createElement("img");
        img.src = data[i].logo;
        extensionHeader.append(img);

        let textContainer = document.createElement("div");
        let p = document.createElement("p");
        p.innerText = data[i].name;
        textContainer.append(p);
        let span = document.createElement("span");
        span.innerText = data[i].description;
        textContainer.append(span);
        extensionHeader.append(textContainer);

        extension.append(extensionHeader);




        let extensionControl = document.createElement("div");
        extensionControl.classList.add("extension-control");

        let removeButton = document.createElement("div");
        removeButton.innerText = "Remove";
        extensionControl.append(removeButton);

        let toggleActive = document.createElement("div");
        toggleActive.classList.add("toggle-active");
        extensionControl.append(toggleActive);

        extension.append(extensionControl)

        extension.classList.add(data[i].isActive)


        document.querySelector(".grid").append(extension)
    }
});





if (localStorage.getItem("bk-theme")) {
    document.body.classList.add(localStorage.getItem("bk-theme"))
}


if (document.body.classList.contains("bk-white")) {
    document.documentElement.style.setProperty("--main-theme", "var(--Neutral0)");
    document.querySelector(".header .theme-toggle").classList.add("light");
    document.querySelector(".header .theme-toggle").classList.remove("night");
    document.documentElement.style.setProperty("--main-text", "var(--Neutral800)");
} else {
    document.documentElement.style.setProperty("--main-theme", "var(--Neutral800)");
    document.querySelector(".header .theme-toggle").classList.add("night");
    document.querySelector(".header .theme-toggle").classList.remove("light");
    document.documentElement.style.setProperty("--main-text", "var(--Neutral0)");
}

window.addEventListener("click", (eventObj) => {
    if (eventObj.target.closest(".theme-toggle")) {
        document.body.classList.toggle("bk-white")
        localStorage.setItem("bk-theme", document.body.className);
    }

    if (document.body.classList.contains("bk-white")) {
        document.documentElement.style.setProperty("--main-theme", "var(--Neutral0)");
        document.querySelector(".header .theme-toggle").classList.add("light");
        document.querySelector(".header .theme-toggle").classList.remove("night");
        document.documentElement.style.setProperty("--main-text", "var(--Neutral800)");
    } else {
        document.documentElement.style.setProperty("--main-theme", "var(--Neutral800)");
        document.querySelector(".header .theme-toggle").classList.add("night");
        document.querySelector(".header .theme-toggle").classList.remove("light");
        document.documentElement.style.setProperty("--main-text", "var(--Neutral0)");
    }




    if (eventObj.target.classList.contains("toggle-active")) {
        eventObj.target.closest(".extension").classList.toggle("true")
        console.log(document.querySelector(".extension"))
    }




    if (eventObj.target.classList.contains("removed-button")) {
        document.querySelector(".remove-aside").style.left = window.getComputedStyle(document.querySelector(".remove-aside")).getPropertyValue("left") === "0px" ? "-250px" : "0px";
    }



    if (eventObj.target.matches(".grid .extension .extension-control div:first-child")) {
        eventObj.target.innerText = "Add";
        document.querySelector(".remove-aside .extensions-container").appendChild(eventObj.target.closest(".extension"))
    } else if (eventObj.target.matches(".remove-aside .extension .extension-control div:first-child")) {
        eventObj.target.innerText = "Remove";
        document.querySelector(".grid").appendChild(eventObj.target.closest(".extension"));
    }
})



ulExtensions.forEach((li) => {
    li.addEventListener("click", (eventObj) => {
        document.querySelector(".extensions ul li.active").classList.remove("active");
        eventObj.target.classList.add("active");

        if (li.dataset.select === "active") {
            document.querySelectorAll(".grid .extension").forEach((extension) => {
                if (!extension.classList.contains("true")) {
                    extension.style.display = "none"
                } else {
                    extension.style.display = "";
                }
            })
        } else if (li.dataset.select === "inactive") {
            document.querySelectorAll(".grid .extension").forEach((extension) => {
                if (extension.classList.contains("true")) {
                    extension.style.display = "none"
                } else {
                    extension.style.display = "";
                }
            })
        } else {
            document.querySelectorAll(".grid .extension").forEach((extension) => {
                extension.style.display = "";
            })
        }
    });
});