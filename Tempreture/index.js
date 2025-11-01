var Tempreture = document.querySelector(".Tempreture");
        var users = [];

        Tempreture.onsubmit = function(e) {
            e.preventDefault(); 

            var elements = e.target.elements;
            var tempvalue = parseFloat(elements[0].value);
            var tempunit = elements[1].value;

            var TempInCels;

            
            if (tempunit === "Fahrenheit") {
                TempInCels = (tempvalue - 32) * 5 / 9;
            } else {
                TempInCels = tempvalue;
            }

            
            users.push({
                tempvalue,
                tempunit,
                TempInCels: TempInCels.toFixed(2)
            });

            changeTemp();
        }

        function changeTemp() {
            var data = "";

            for (var i = 0; i < users.length; i++) {
                data += `
                    <tr>
                        <td>${users[i].tempvalue}</td>
                        <td>${users[i].tempunit}</td>
                        <td>${users[i].TempInCels}</td>
                    </tr>
                `;
            }

            document.querySelector(".users").innerHTML = data;
        }