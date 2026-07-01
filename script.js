const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".buttons button");
const historyList = document.getElementById("historyList");


const history = document.querySelector(".history");

const historyBtn =
document.getElementById("historyBtn");

const closeHistory =
document.getElementById("closeHistory");

const clearHistory =
document.getElementById("clearHistory");

//open history 
historyBtn.addEventListener("click",()=>{

    history.classList.add("active");

});

//close history
closeHistory.addEventListener("click",()=>{

    history.classList.remove("active");

});

//clear history
clearHistory.addEventListener("click",()=>{

    historyList.innerHTML="";

});

// Number & Operator Buttons
buttons.forEach(button => {

    button.addEventListener("click", () => {

        // AC
        if (button.classList.contains("clear")) {
            screen.value = "";
            return;
        }

        // Delete
        if (button.classList.contains("delete")) {
            screen.value = screen.value.slice(0, -1);
            return;
        }

        // Equal
        if (button.classList.contains("equal")) {

            if (screen.value === "") return;

            try {

                const expression = screen.value;
                const result = eval(expression);

                const item = document.createElement("li");
                item.textContent = `${expression} = ${result}`;

                historyList.prepend(item);

                screen.value = result;

            } catch {

                screen.value = "Error";

                setTimeout(() => {
                    screen.value = "";
                }, 1000);

            }

            return;
        }

        let value;

        // Get value from button
        if (button.querySelector("i")) {
            return;
        } else {
            value = button.textContent;
        }

        // Prevent multiple operators
        const operators = ["+", "-", "*", "/", "%"];
        const lastChar = screen.value.slice(-1);

        if (
            operators.includes(value) &&
            operators.includes(lastChar)
        ) {
            return;
        }

        // Prevent multiple decimals
        if (value === ".") {

            const parts = screen.value.split(/[+\-*/%]/);

            if (parts[parts.length - 1].includes(".")) {
                return;
            }

        }

        screen.value += value;

    });

});

// Keyboard Support

document.addEventListener("keydown", (e) => {

    const key = e.key;

    // Numbers
    if (key >= "0" && key <= "9") {
        screen.value += key;
    }

    // Operators
    if (["+", "-", "*", "/", "%", "."].includes(key)) {

        const lastChar = screen.value.slice(-1);

        const operators = ["+", "-", "*", "/", "%"];

        if (
            operators.includes(key) &&
            operators.includes(lastChar)
        ) {
            return;
        }

        screen.value += key;
    }

    // Backspace
    if (key === "Backspace") {
        screen.value = screen.value.slice(0, -1);
    }

    // Escape
    if (key === "Escape") {
        screen.value = "";
    }

    // Enter
    if (key === "Enter") {

        e.preventDefault();

        if (screen.value === "") return;

        try {

            const expression = screen.value;
            const result = eval(expression);

            const item = document.createElement("li");
            item.textContent = `${expression} = ${result}`;

            historyList.prepend(item);

            screen.value = result;

        } catch {

            screen.value = "Error";

            setTimeout(() => {
                screen.value = "";
            }, 1000);

        }

    }

});