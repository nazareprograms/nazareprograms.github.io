const modules = document.getElementById("modules");
const services = document.getElementById("services");
const prices = document.getElementById("preco");




function open_mod_menu(event)
{
    event.preventDefault();

    services.classList.add("close");

    prices.classList.remove("open_prices");
    prices.classList.remove("Fade_prices");

    modules.classList.add("openMenu");
    modules.classList.add("Fade");

    setTimeout(() => {
        modules.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 1);
}

function open_price(){
    prices.classList.add("open_prices");
    prices.classList.add("Fade_prices");

}

modules.addEventListener("mouseleave",function()
{
    prices.classList.remove("open_prices");
    prices.classList.remove("Fade_prices");
    modules.classList.remove("Fade")
    modules.classList.remove("openMenu");
    modules.classList.remove("open");
    services.classList.remove("close");
});
prices.addEventListener("mouseleave",function()
{
    prices.classList.remove("open");
    prices.classList.remove("Fade");
});
