// LOGIN

function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;


    if(username=="admin" && password=="12345"){

        window.location="dashboard.html";

    }
    else{

        alert("Wrong Username or Password");

    }

}



// ================= BOOK =================


function addBook(){

    let name = document.getElementById("bookName").value;
    let author = document.getElementById("author").value;


    if(name=="" || author==""){

        alert("Please Fill Book Details");
        return;

    }


    let books = JSON.parse(localStorage.getItem("books")) || [];


    books.push({

        name:name,
        author:author

    });


    localStorage.setItem("books",JSON.stringify(books));


    showBooks();


    alert("Book Added");

}



function showBooks(){

    let table = document.getElementById("bookList");

    if(!table) return;


    table.innerHTML="";


    let books = JSON.parse(localStorage.getItem("books")) || [];


    books.forEach(function(book,index){


        let row = table.insertRow();


        row.innerHTML=`

        <td>${book.name}</td>
        <td>${book.author}</td>
       <td>
<button onclick="editBook(${index})">Edit</button>

<button onclick="deleteBook(${index})">
Delete
</button>
</td>

        `;


    });

}



function deleteBook(index){

    let books = JSON.parse(localStorage.getItem("books")) || [];


    books.splice(index,1);


    localStorage.setItem("books",JSON.stringify(books));


    showBooks();

}





// ================= STUDENT =================



function addStudent(){


    let name = document.getElementById("studentName").value;
    let roll = document.getElementById("rollNo").value;
    let course = document.getElementById("course").value;



    if(name=="" || roll=="" || course==""){

        alert("Please Fill Student Details");
        return;

    }



    let students = JSON.parse(localStorage.getItem("students")) || [];



    students.push({

        name:name,
        roll:roll,
        course:course

    });



    localStorage.setItem("students",JSON.stringify(students));


    showStudents();


    alert("Student Added");


}



function showStudents(){


    let table = document.getElementById("studentList");


    if(!table) return;


    table.innerHTML="";



    let students = JSON.parse(localStorage.getItem("students")) || [];



    students.forEach(function(student,index){


        let row = table.insertRow();



        row.innerHTML=`

        <td>${student.roll}</td>
        <td>${student.name}</td>
        <td>${student.course}</td>

       <td>

<button onclick="editStudent(${index})">
Edit
</button>


<button onclick="deleteStudent(${index})">
Delete
</button>

</td>

        `;


    });


}



function deleteStudent(index){


    let students = JSON.parse(localStorage.getItem("students")) || [];


    students.splice(index,1);


    localStorage.setItem("students",JSON.stringify(students));


    showStudents();

}





// ================= ISSUE BOOK =================



function issueBook(){


    let student = document.getElementById("issueStudent").value;

    let book = document.getElementById("issueBookName").value;

    let date = document.getElementById("issueDate").value;



    if(student=="" || book=="" || date==""){

        alert("Please Fill All Details");
        return;

    }



    let issues = JSON.parse(localStorage.getItem("issues")) || [];



    issues.push({

        student:student,
        book:book,
        date:date

    });



    localStorage.setItem("issues",JSON.stringify(issues));



    showIssues();



    alert("Book Issued Successfully");


}





function showIssues(){


    let table = document.getElementById("issueList");


    if(!table) return;



    table.innerHTML="";



    let issues = JSON.parse(localStorage.getItem("issues")) || [];



    issues.forEach(function(issue,index){


        let row = table.insertRow();



        row.innerHTML=`

        <td>${issue.student}</td>
        <td>${issue.book}</td>
        <td>${issue.date}</td>

        <td>
        <button onclick="deleteIssue(${index})">Delete</button>
        </td>

        `;


    });


}




function deleteIssue(index){


    let issues = JSON.parse(localStorage.getItem("issues")) || [];


    issues.splice(index,1);



    localStorage.setItem("issues",JSON.stringify(issues));



    showIssues();


}






// ================= RETURN BOOK =================



// RETURN BOOK

function returnBook(){

    let student = document.getElementById("returnStudent").value;

    let book = document.getElementById("returnBookName").value;

    let date = document.getElementById("returnDate").value;



    if(student=="" || book=="" || date==""){

        alert("Please Fill All Details");
        return;

    }



    // Save Return Book

    let returns = JSON.parse(localStorage.getItem("returns")) || [];


    returns.push({

        student:student,
        book:book,
        date:date

    });


    localStorage.setItem("returns",JSON.stringify(returns));



    // Remove From Issue List

    let issues = JSON.parse(localStorage.getItem("issues")) || [];


    issues = issues.filter(function(issue){


        return !(issue.student == student && issue.book == book);


    });



    localStorage.setItem("issues",JSON.stringify(issues));



    showIssues();

    showReturns();



    alert("Book Returned Successfully");


}





function showReturns(){


    let table = document.getElementById("returnList");


    if(!table) return;



    table.innerHTML="";



    let returns = JSON.parse(localStorage.getItem("returns")) || [];



    returns.forEach(function(item,index){


        let row = table.insertRow();



        row.innerHTML=`

        <td>${item.student}</td>
        <td>${item.book}</td>
        <td>${item.date}</td>

        <td>
        <button onclick="deleteReturn(${index})">Delete</button>
        </td>

        `;


    });


}




function deleteReturn(index){


    let returns = JSON.parse(localStorage.getItem("returns")) || [];


    returns.splice(index,1);



    localStorage.setItem("returns",JSON.stringify(returns));


    showReturns();


}






// ================= DASHBOARD =================



function dashboardCount(){


    let books = document.getElementById("totalBooks");

    let students = document.getElementById("totalStudents");

    let issued = document.getElementById("totalIssued");

    let returned = document.getElementById("totalReturned");



    if(books){

        books.innerHTML =
        JSON.parse(localStorage.getItem("books") || "[]").length;

    }



    if(students){

        students.innerHTML =
        JSON.parse(localStorage.getItem("students") || "[]").length;

    }



    if(issued){

        issued.innerHTML =
        JSON.parse(localStorage.getItem("issues") || "[]").length;

    }



    if(returned){

        returned.innerHTML =
        JSON.parse(localStorage.getItem("returns") || "[]").length;

    }


}




window.onload=function(){

    showBooks();

    showStudents();

    showIssues();

    showReturns();

    dashboardCount();

};
// SEARCH BOOK

function searchBook(){

    let search = document.getElementById("searchBook").value.toLowerCase();


    let table = document.getElementById("bookList");


    let books = JSON.parse(localStorage.getItem("books")) || [];


    table.innerHTML = "";


    books.forEach(function(book,index){


        if(book.name.toLowerCase().includes(search)){


            let row = table.insertRow();


            row.innerHTML = `

            <td>${book.name}</td>

            <td>${book.author}</td>

            <td>
            <button onclick="deleteBook(${index})">Delete</button>
            </td>

            `;


        }


    });


}
function editBook(index){

    let books = JSON.parse(localStorage.getItem("books")) || [];


    let newName = prompt("Enter New Book Name", books[index].name);

    let newAuthor = prompt("Enter New Author Name", books[index].author);



    if(newName!="" && newAuthor!=""){


        books[index].name = newName;

        books[index].author = newAuthor;


        localStorage.setItem("books", JSON.stringify(books));


        showBooks();


        alert("Book Updated");

    }

}
function editStudent(index){


    let students = JSON.parse(localStorage.getItem("students")) || [];


    let newName = prompt(
        "Enter New Student Name",
        students[index].name
    );


    let newRoll = prompt(
        "Enter New Roll Number",
        students[index].roll
    );


    let newCourse = prompt(
        "Enter New Course",
        students[index].course
    );



    if(newName!="" && newRoll!="" && newCourse!=""){


        students[index].name = newName;

        students[index].roll = newRoll;

        students[index].course = newCourse;



        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );


        showStudents();


        alert("Student Updated");

    }


}
// LOAD STUDENTS IN ISSUE DROPDOWN

function loadIssueStudents(){

    let select = document.getElementById("issueStudent");

    if(!select) return;


    select.innerHTML = `
    <option value="">
    Select Student
    </option>
    `;


    let students = JSON.parse(localStorage.getItem("students")) || [];


    students.forEach(function(student){


        let option = document.createElement("option");


        option.value = student.name;


        option.textContent = student.name;


        select.appendChild(option);


    });

}



window.addEventListener("load", loadIssueStudents);
// DASHBOARD WELCOME


// LIVE DATE AND TIME

function dashboardWelcome(){

    let welcome = document.getElementById("welcome");
    let dateTime = document.getElementById("dateTime");


    if(welcome){
        welcome.innerHTML = "Welcome Admin 👋";
    }


    function updateTime(){

        let now = new Date();


        let date = now.toLocaleDateString("en-IN");


        let time = now.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });


        if(dateTime){

            dateTime.innerHTML =
            "Date: " + date + " | Time: " + time;

        }

    }


    updateTime();

    setInterval(updateTime,1000);

}


window.addEventListener("load", dashboardWelcome);