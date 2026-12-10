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