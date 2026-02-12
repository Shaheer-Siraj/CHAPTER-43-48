function showAlert(){
alert("Welcome To My Page");
}
//Question 2 //
function mob1(){
    alert("Iphone 16 pro max")
}
function mob2(){
    alert("Samsung Galaxy S24")
}

function mob3(){
    alert("Iphone 17 pro max")
}

function mob4(){
    alert("Samsung Galaxy S25")

}
//QUESTION #3

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    const number = counter.querySelector('.number');
    const plus = counter.querySelector('.plus');
    const minus = counter.querySelector('.minus');
    let count = 0;

    plus.addEventListener('click', () => {
        count++;
        number.textContent = count;
    });

    minus.addEventListener('click', () => {
        count--;
        number.textContent = count;
    });
});
//QESTION #4
let students = []

        function newStudent(){
            let studentName = document.getElementById("studentName").value;
            let studentBatch = document.getElementById("studentBatch").value;
            let studentObj = {
                name: studentName,
                batch: studentBatch
            }
            students.push(studentObj)
            printTable()
        }

        function deleteStudent(index){
            students.splice(index, 1)

            printTable()
        }

        function printTable(){
            let rows = ""
            for(let i=1; i < students.length; i++){
                rows += `
                    <tr>
                        <td>${i}</td>
                        <td>${students[i].name}</td>
                        <td>${students[i].batch}</td>
                        <td>
                            <button class="btn1" onClick="deleteStudent(${i})">Delete</button>
                        </td>
                    </tr>
                `
            }

            document.getElementById("tbody").innerHTML = rows
        }





//QESTION #5
        function changeSource(type){
            if(type == 'new'){
                document.getElementById("myImg").src = "last.jpg"
            }else{
                document.getElementById("myImg").src = "last1.jpg"
            }
        }
