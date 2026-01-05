document.querySelector(".card").animate(
    [
        { opacity : 0, transform: "scale(0.95)"},
        { opacity : 1, transform: "scale(1)"}

    ],
    {
        duration: 600,
        easing: "ease-out"
    }

)