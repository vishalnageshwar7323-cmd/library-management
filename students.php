<!DOCTYPE html>
<html>

<head>

<title>Students Management</title>

<link rel="stylesheet" href="css/style.css">

</head>


<body>


<div class="sidebar">

<h2>Library</h2>

<ul>

<li><a href="dashboard.html">Dashboard</a></li>

<li><a href="books.html">Books</a></li>

<li><a href="students.html">Students</a></li>

<li><a href="issue.html">Issue Book</a></li>

<li><a href="return.html">Return Book</a></li>

<li><a href="index.html">Logout</a></li>

</ul>

</div>



<div class="main">


<h1>Students Management</h1>



<h2>Add Student</h2>


<input type="text" id="studentName" placeholder="Student Name">

<br><br>


<input type="text" id="rollNo" placeholder="Roll Number">

<br><br>


<input type="text" id="course" placeholder="Course">

<br><br>


<button type="button" onclick="addStudent()">
Add Student
</button>




<h2>Student List</h2>



<table border="1" cellpadding="10">


<tr>

<th>Roll No</th>

<th>Name</th>

<th>Course</th>

<th>Action</th>

</tr>



<tbody id="studentList">


</tbody>



</table>



</div>



<script src="js/script.js"></script>


</body>

</html>