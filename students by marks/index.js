var studentsMarks = document.querySelector(".studentsMarks");
var users = [];


studentsMarks.onsubmit = function(e){
    e.preventDefault();
    var elements = e.target.elements;


    var user = {
        student: elements[0].value,
        mark: elements[1].value,
        
    }
    if (isNaN(user.mark)) {
    alert("Please enter a valid number for the mark.");
    return;
}

    users.push(user);
    toAppreciation();
}


function toAppreciation(){
    var data = ``;

    for(var i=0; i< users.length;i++){
        var student = users[i].student;
        var mark = users[i].mark;
        var Appreciation;

        if(mark >= 90){
            Appreciation = "Excellent";
        } else if(mark>=80 && mark<=89){
             Appreciation = "Very good";
        } else if(mark>=70 && mark<=79){
             Appreciation = "good";
        } else if(mark>=60 && mark<=69){
             Appreciation = "accepted";
        } else {
            Appreciation = "weak";
        }

        data += `
        <tr>
            <td>${student}</td>
            <td>${mark}</td>
            <td>${Appreciation}</td>
        </tr>
    
    
    `;
    }
    

    document.querySelector(".users").innerHTML = data;
}
