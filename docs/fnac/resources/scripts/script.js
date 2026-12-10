// ------------------------------------------------------------------
// VARIABLES
// ------------------------------------------------------------------
let locDropIsOpen = false;
let mobiNavIsOpen = false;
// ------------------------------------------------------------------

function ToggleLocDrop()
{
    const locDrop = document.getElementById('location-drop');
    const locDropBtn = document.getElementById('location-drop-btn');

    if (locDropIsOpen)
    {
        locDrop.style.display = 'none';
        locDropBtn.textContent = '•'
        locDropIsOpen = false;
    }
    else
    {
        locDrop.style.display = 'block';
        locDropBtn.textContent = '·'
        locDropIsOpen = true;
    }
}

function ToggleMobiNav()
{
    const mobiNav = document.getElementById('mobi-navigation');

    if (mobiNavIsOpen)
    {
        mobiNav.style.display = 'none';
        mobiNavIsOpen = false;
    }
    else
    {
        mobiNav.style.display = 'block';
        mobiNavIsOpen = true;
    }
}

function ForceCloseMobiNav()
{
    const mobiNav = document.getElementById('mobi-navigation');

    mobiNav.style.display = 'none';
    mobiNavIsOpen = false;
}

function ClearPage() // unloads every page
{
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('menu-page').style.display = 'none';
    document.getElementById('teasers-page').style.display = 'none';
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