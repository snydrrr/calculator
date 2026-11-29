let display = document.getElementById("display");
function clearDisplay() {
            display.value = "";
        }

function appendToDisplay(value) {
    if (display.value === "Error") {
            display.value = "";
        }
            display.value += value;
        }

function calculate() {
            try {
               let result = eval(display.value);
               if(result== Infinity || result == -Infinity) {
                display.value = "Error";
               }
               else{
               display.value = result;
               }
            } catch (error) {
                display.value = "Error";
            }

        }
