// #region ----------------------------------------------------------
// VARIABLES
// ------------------------------------------------------------------
const inputBox = document.getElementById('input');
const prompt = document.getElementById('prompt');
const reject = `Command not recognised. Type "help" or "?" for a list of basic commands.`;
let previousCommands = [];
let history = [];
let keyCount = 0;
// #endregion -------------------------------------------------------

inputBox.addEventListener('keydown', (event) =>
{
    // Store and run command on pressing enter, then scroll to bottom
    if (event.key === "Enter")
    {
        keyCount = 0;
        const command = `Guest@carrots-main ~: ${inputBox.value}`;
        history.push(inputBox.value); // Add command to history to be reused later
        previousCommands.push(command); // Store the command
        ShowCommand(inputBox.value);
        window.scrollTo(0, document.body.scrollHeight);
    }

    if (event.key === "ArrowUp")
    {
        if (keyCount === 0) currentCommand = inputBox.value;
        keyCount++;

        for (let i = 0; i < keyCount; i++) if (history[history.length - (i + 1)] !== undefined) inputBox.value = history[history.length - (i + 1)];
    }
    
    if (event.key === "Escape")
    {
        inputBox.value = "";
        keyCount = 0;
    }
});

// Run the command, then add it and its output to the backlog
function ShowCommand(command)
{
    let identifier;
    let args = ""; // Prevent "echo Hello, World!" outputting "undefinedHello, World!"

    // Loop through every word. If it's the first word, it's the ident, else it's an argument
    for (let i = 0; i < command.split(" ").length; i++)
    {
        if (i === 0) identifier = command.split(" ")[i];
        // Prevent adding a space if it's the last word
        else if (i === command.split(" ").length - 1) args += new String(command.split(" ")[i]);
        else args += new String(command.split(" ")[i] + " ");
    }

    const output = RunCommand(identifier, args); // Run the command and store its output
    console.log(output); // Log output for debugging

    // Clear the backlog
    prompt.innerHTML = "";

    // Add all commands to the backlog
    for (let i = 0; i < previousCommands.length; i++)
    {
        prompt.innerHTML += previousCommands[i];
        if (previousCommands[i] !== "") prompt.innerHTML += "<br>";
    }

    // Add the output to the backlog
    prompt.innerHTML += output;
    previousCommands.push(output);

    input.value = ""; // Clear the text input
}

function RunCommand(ident, args)
{
    // Log the command in two parts for debugging
    console.log(`Identifier: ${ident}\nArguments: ${args}`);

    switch (ident.toLowerCase()) // The Toby Fox method!
    {
        case "": return "";
        case "help": return Help();
        case "?": return Help();
        case "about": return About();
        case "shell": return Shell(args);
        case "carrot": return Carrot();
        case "list": return List(args);
        case "ret": return Ret(args);
        case "echo": return Echo(args);
        case "edit": return Edit(args);
        case "del": return Del(args);
        case "perms": return Perms();
        case "new": return New(args);
        case "exit": return Exit();
        case "hello": return Hello(args);
        default: return reject;
    }
}

// #region ----------------------------------------------------------
// COMMANDS
/* These are the commands themselves. Each command is a separate
   function that can execute its own JavaScript code, making this
   console about as functional as actual DOS! */
// ------------------------------------------------------------------
function Help()
{
    return "Basic Commands<br>-----------------<br>LIST  - Lists drives, files and directories.<br>ABOUT - Prints basic system information.<br>SHELL - Loads the OS 9X GUI<br>RET   - Prints the contents of a file.<br>EDIT  - Edits files.<br>DEL   - Deletes files.<br>ECHO  - Prints text."
}

function About()
{
    return "-----------------<br>Minifirm Stacks 9 v9.10.5<br>Patch Pack 5<br>(c) Minifirm LLC. 2013<br>Connected to device remotely:<br>carrots-main<br>As user:<br>Guest<br>-----------------";
}

function Shell(params)
{
    if (params.toLowerCase() === "--safe" || params.toLowerCase() === "-s") return "Unable to load shell in safe mode.";
    else return `Unable to load shell. Use "--safe" or "-s" to try loading in safe mode.`;
}

function Carrot()
{
    return "Carrots are good for you!";
}

function List(params)
{
    if (params.toLowerCase().split(" ")[0] === "drv") return "|--------------------|<br>| DRIVE LIST         |<br>|--------------------|<br>| HD:A/          | 0 |<br>|--------------------|";
    else if (params.toLowerCase().split(" ")[0] === "file") return "|--------------------|<br>| FILE LIST          |<br>|--------------------|<br>| certificate.rtf -- 580b<br>|--------------------|";
    else return "List what? (drv / file)";
}

function Ret(perams)
{
    if (perams === "certificate.rtf") return "Displaying rich text as plain text<br>--------------------<br>Certificate of Business Ownership<br>Awarded to:<br>Peter Freeman of Carrot's! Entertainment LTD.<br>Year: 1992                                                                            Expires: 2002";
    else if (perams === "") return "Usage: RET [FILE NAME]";
    else return `Can't find "${perams}". Double-check the spelling is correct and try again.`;
}

function Edit(perams)
{
    return `You are missing the required permissions to edit "${perams}". Use "PERMS" to check your permissions.`;
}

function Del(perams)
{
    return `You are missing the required permissions to delete "${perams}". Use "PERMS" to check your permissions.`;
}

function Echo(perams)
{
    return perams;
}

function Perms()
{
    return "Your user account holds the following permissions:<br>- Read filesystem<br>- Connect to this computer remotely";
}

function Exit()
{
    return `Please close the remote client window/tab to exit, or use "NEW" to start a new session.`;
}

function New(perams)
{
    if (perams.toLowerCase() === "session")
    {
        window.location.reload();
        return "Opening a new session..."; // This line wouldn't normally affect anything, but if your internet is REALLY slow, it helps with immersion.
    }
    else if (perams.toLowerCase().split(" ")[0] === "file") return `You are missing the required permissions to create "${perams.substring("file".length + 1)}". Use "PERMS" to check your permissions.`
    else if (perams.toLowerCase().split(" ")[0] === "dir") return `You are missing the required permissions to create "/${perams.substring("dir".length + 1)}". Use "PERMS" to check your permissions.`
    else return "New what? (session / file / dir)";
}

function Hello(perams)
{
    if (perams.toLowerCase() === "world")
    {
        document.body.style.color = "rgba(19, 161, 14, 1)";
        document.body.style.fontFamily = "Courier Prime";
        document.body.style.fontWeight = "700";
        inputBox.style.color = "rgba(19, 161, 14, 1)";
        inputBox.style.fontFamily = "Courier Prime";
        inputBox.style.fontWeight = "700";
        return "The Matrix has you, Neo.";
    }
    else return reject;
}
// #endregion -------------------------------------------------------