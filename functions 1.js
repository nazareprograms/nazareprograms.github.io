const modules = document.getElementById("modules");
const services = document.getElementById("services");
const prices = document.getElementById("preco");


function openModules()
{
    modules.classList.add("open");
    services.classList.add("close")
    
}

function open_mod_menu()
{
    modules.classList.add("openMenu")
    modules.classList.add("Fade")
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
