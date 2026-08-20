<!DOCTYPE html>
<html>

<head>

<title>Issue Book</title>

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


<h1>Issue Book Management</h1>


<h2>Issue New Book</h2>


<form>


<select id="issueStudent">

<option value="">
Select Student
</option>

</select>

<br><br>


<select id="issueBookName">

<option value="">
Select Book
</option>

</select>

<br><br>


<input type="date" id="issueDate">


<br><br>


<button type="button" onclick="issueBook()">
Issue Book
</button>


</form>




<h2>Issued Book List</h2>


<table border="1" cellpadding="10">


<tr>

<th>Student Name</th>

<th>Book Name</th>

<th>Issue Date</th>

<th>Action</th>

</tr>


<tbody id="issueList">


</tbody>


</table>



</div>


<script src="js/script.js"></script>


</body>

</html>