window.addEventListener('load', function() {
    var passed = 0;
    var passCountEl = document.getElementById('pass-count');

    function updateScore() {
        passCountEl.innerText = passed;
    }

    var mockEmployees =[
        { id: 1, name: "Alice", salary: 60000, job: { department: "IT" } },
        { id: 3, name: "Charlie", salary: 55000 }
    ];

    var tests =[
        { id: 'q1', run: function() { return isOdd(3) === true && isOdd(8) === false; } },
        { id: 'q2', run: function() { return getMin(15, 25) === 15 && getMin(40, 10) === 10; } },
        { id: 'q3', run: function() { return getRectangleArea(5, 10) === 50; } },
        { id: 'q4', run: function() { return celsiusToFahrenheit(0) === 32 && celsiusToFahrenheit(100) === 212; } },

        { id: 'q5', run: function() { return toUpperCaseString('hello') === 'HELLO'; } },
        { id: 'q6', run: function() { return getFirstChar('apple') === 'a' && getFirstChar('Zebra') === 'Z'; } },
        { id: 'q7', run: function() { return trimString('  spaced  ') === 'spaced'; } },
        { id: 'q8', run: function() { return checkEndsWith('coding', 'g') === true && checkEndsWith('web', 'a') === false; } },

        { id: 'q9', run: function() { return getLastItem([10, 20, 35]) === 35; } },
        { id: 'q10', run: function() { var a = [1, 2, 3]; var p = popItem(a); return p === 3 && a.length === 2; } },
        { id: 'q11', run: function() { return JSON.stringify(getEvens([1, 2, 3, 4, 5, 6])) === '[2,4,6]'; } },
        { id: 'q12', run: function() { return JSON.stringify(getEmployeeNames(mockEmployees)) === '["Alice","Charlie"]'; } },
        { id: 'q13', run: function() { return multiplyArray([2, 3, 4]) === 24; } },

        { id: 'q14', run: function() {
            var d = document.createElement('section');
            d.innerHTML = '<div></div><p></p><div></div>';
            return countDivs(d) === 2;
        }},
        { id: 'q15', run: function() {
            var d = document.createElement('div');
            d.className = 'box active hidden';
            removeClass(d, 'active');
            return d.className.indexOf('active') === -1 && d.className.indexOf('box') !== -1;
        }},
        { id: 'q16', run: function() {
            var a = createLink('Google', 'https://google.com');
            return a.tagName === 'A' && a.innerText === 'Google' && a.getAttribute('href') === 'https://google.com';
        }},
        { id: 'q17', run: function() {
            var input = document.createElement('input');
            input.value = 'typed text';
            return getInputValue(input) === 'typed text';
        }},
        { id: 'q18', run: function() {
            var d = document.createElement('div');
            setTextColor(d, 'blue');
            return d.style.color === 'blue';
        }},
        { id: 'q19', run: function() {
            var p = document.createElement('div');
            var c = document.createElement('span');
            p.appendChild(c);
            removeElement(c);
            return p.childNodes.length === 0;
        }},
        { id: 'q20', run: function() {
            var el = document.createElement('button');
            var originalAlert = window.alert;
            var alerted = false;
            window.alert = function(msg) { if (msg === 'clicked') alerted = true; };
            addClickAlert(el, 'clicked');
            
            var event = document.createEvent('Event');
            event.initEvent('click', true, true);
            el.dispatchEvent(event);
            
            window.alert = originalAlert;
            return alerted;
        }},

        { id: 'q21', run: function() { return hasProp({ x: 10 }, 'x') === true && hasProp({ y: 5 }, 'z') === false; } },
        { id: 'q22', run: function() { return JSON.stringify(getObjValues({ a: 1, b: 2 }).sort()) === '[1,2]'; } },
        { id: 'q23', run: function() { 
            var orig = { foo: 'bar' };
            var clone = cloneObject(orig);
            clone.foo = 'baz';
            return orig.foo === 'bar' && clone.foo === 'baz';
        }},
        { id: 'q24', run: function() { return getEmployeeDept(mockEmployees[0]) === 'IT' && getEmployeeDept(mockEmployees[1]) === 'Unassigned'; } },
        { id: 'q25', run: function() { return addFullName({}, 'Jane', 'Doe').fullName === 'Jane Doe'; } },

        { id: 'q26', run: function() {
            localStorage.setItem('dummy', 'data');
            clearAllData();
            return localStorage.length === 0;
        }},
        { id: 'q27', run: function() {
            localStorage.clear();
            localStorage.setItem('k1', 'v1');
            localStorage.setItem('k2', 'v2');
            var len = getStorageLength();
            localStorage.clear();
            return len === 2;
        }},
        { id: 'q28', run: function() {
            saveJSON('myObj', { test: 123 });
            return localStorage.getItem('myObj') === '{"test":123}';
        }},
        { id: 'q29', run: function() {
            localStorage.setItem('loadObj', '{"loaded":true}');
            return loadJSON('loadObj').loaded === true;
        }},
        { id: 'q30', run: function() { return isValidJSON('{"a":1}') === true && isValidJSON('not json') === false; } }
    ];

    for (var i = 0; i < tests.length; i++) {
        var test = tests[i];
        var box = document.getElementById(test.id);
        try {
            var ok = test.run();
            if (ok) {
                box.className += ' pass';
                passed++;
            } else {
                box.className += ' fail';
            }
        } catch (e) {
            box.className += ' fail';
        }
        updateScore();
    }
});