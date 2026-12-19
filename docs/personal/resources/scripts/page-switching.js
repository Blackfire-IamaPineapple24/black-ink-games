function ClearPage() // unloads every page
{
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('whiteboard-page').style.display = 'none';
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