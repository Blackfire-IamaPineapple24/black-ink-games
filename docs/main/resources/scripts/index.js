// #region VARIBLES ---------
let isSidebarOpen = false;
// --------------------------

function ToggleSidebar()
{
    if (!isSidebarOpen)
    {
        isSidebarOpen = true;
        document.getElementById('sidebar').classList.add('open');
    }
    else
    {
        CloseSidebar();
    }
}
// So that the buttons can force-close it.
function CloseSidebar()
{
    isSidebarOpen = false;
    document.getElementById('sidebar').classList.remove('open');
}

function ClearPage() // unloads every page
{
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('games-page').style.display = 'none';
    document.getElementById('socials-page').style.display = 'none';
    document.getElementById('bfi-page').style.display = 'none';
    document.getElementById('nopage').style.display = 'none';
}

function SetPage(page) // loads specified page
{
    ClearPage();
    if (document.getElementById(page + "-page")) document.getElementById(page + "-page").style.display = 'block';
    else document.getElementById('nopage').style.display = 'block';
}

// Called on hash change - calls SetPage and passes in whatever page is in the hash
function UpdatePage()
{
    const hash = window.location.hash;
    if (hash.substring(1) == '') SetPage('home');
    else SetPage(hash.substring(1));
}

// #region EVENT LISTENERS ----------------------
document.addEventListener('DOMContentLoaded', () => {UpdatePage();});
window.addEventListener('hashchange', () => {UpdatePage();});
// #endregion -----------------------------------