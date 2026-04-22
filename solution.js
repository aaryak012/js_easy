// 1. Logic & Math
function isOdd(num) {
    return num % 2 !== 0;
 }
function getMin(a, b) {
    return a<b ? a:b;
 }
function getRectangleArea(w, h) {
    return w*h;
 }
function celsiusToFahrenheit(c) { 
    return(c*9/5)+32;
}

// 2. Strings
function toUpperCaseString(str) { 
    return str.toUpperCase();
}
function getFirstChar(str) {
    return str[0];
 }
function trimString(str) { 
    return str.trim();
}
function checkEndsWith(str, char) {
    return str.endsWith(char);
 }

// 3. Arrays
function getLastItem(arr) {
    return arr[arr.length-1];
 }
function popItem(arr) { 
    return arr.pop();
}
function getEvens(arr) {
    return arr.filter(num => num % 2 ===0);
 }
function getEmployeeNames(emps) { 
    return emps.map(emp =>emp.name);
}
function multiplyArray(arr) {
    return arr.reduce((Product,num) => Product*num,1);
 }

// 4. Advanced DOM
function countDivs(el) { 
    return el.querySelectorAll('div').length;
}
function removeClass(el, className) {
    el.classList.remove(className);
 }
function createLink(text, url) {
    const a=document.createElement('a');
    a.textContent=text;
    a.href=url;
    return a;
 }
function getInputValue(el) { 
    return el.value;
}
function setTextColor(el, color) {
    el.style.color=color;
 }
function removeElement(el) {
    el.remove();
 }
function addClickAlert(el, msg) {
    el.addEventListener('click',function(){
        window.alert(msg);
    })
 }

// 5. Objects
function hasProp(obj, key) { 
    return obj.hasOwnProperty(key);
}
function getObjValues(obj) { 
    return Object.values(obj);
}
function cloneObject(obj) {
    return {...obj};
 }
function getEmployeeDept(emp) {
    return emp.job?.department||"Unassigned";
 }
function addFullName(obj, first, last) { 
    obj.fullName=first +' '+ last;
    return obj;
}

// 6. JSON & Storage
function clearAllData() { 
    localStorage.clear();
}
function getStorageLength() { 
    return localStorage.length;
}
function saveJSON(key, obj) { 
    localStorage.setItem(key,JSON.stringify(obj));
}
function loadJSON(key) { 
    const data=localStorage.getItem(key);
    return data?JSON.parse(data):null;
}
function isValidJSON(str) {
    try{
        JSON.parse(str);
        return true;
    }catch(e){
        return false;
    }
    }
 