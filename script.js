let sign = [];
let number = [];
const operator = document.querySelectorAll(".operator")
const display = document.querySelector(".display")
function operation(a, b, c) {
    if (c == '+') return a + b;
    else if (c == '-') return a - b;
    else if (c == 'x') return a * b;
    else if (c == '/') {
        if (b == 0) return undefined;
        return a / b
    }
}
for (let i = 0; i < operator.length; i++) {
    operator[i].addEventListener("click", () => {
        let num = Number(str);
        if (str != "") number.push(Number(num))
        str = ""
        if (number.length != 0) {
            if (sign.length == 1) {
                if (number.length == 2) {
                    let ans = operation(number[0], number[1], sign[0])
                    display.textContent = String(ans)
                    sign[0] = operator[i].textContent;
                    number.pop();
                    number[0] = ans;
                }
                else {
                    sign[0] = operator[i].textContent
                }
            }
            else {
                sign.push(operator[i].textContent)
            }
        }
    })
}
const back = document.querySelector(".back")
back.addEventListener("click", () =>{
    let a = display.textContent;
    if(str != ""){
        str = str.slice(0, -1)
        display.textContent = str;
    }
    else if(number.length > 0){
        number[number.length - 1] = Number(String(number[number.length - 1]).slice(0, -1))
        display.textContent = String(number[number.length -1])
    }
})
const equal = document.querySelector(".equal");
equal.addEventListener("click", () => {
    str = ""
    let num = Number(display.textContent);
    if (number.length == 1 && sign.length == 1 && num != null) {
        number.push(Number(num))
    }
    if (number.length == 2 && sign.length == 1) {
        let ans = operation(number[0], number[1], sign[0])
        display.textContent = String(ans)
        sign.pop();
        number.pop();
        number[0] = ans;
    }
})
const clear = document.querySelector(".clear")
clear.addEventListener("click", () => {
    str = ""
    number = []
    sign = []
    display.textContent = ""
})
const operand = document.querySelectorAll(".operand")
let str = "";
for (let i = 0; i < operand.length; i++) {
    operand[i].addEventListener("click", () => {
        if (!str.includes(".") || operand[i].textContent != ".") {
            if (number.length == 1 && sign.length == 0) {
                str = ""
                display.textContent = String(str)
                number = []
            }
            str += operand[i].textContent;
            display.textContent = str;
        }
    })
}
