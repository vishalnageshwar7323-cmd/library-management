<!DOCTYPE html>
<html>

<head>

<title>Return Book</title>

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


<h1>Return Book Management</h1>


<h2>Return Book</h2>


<form>


<input type="text" id="returnStudent" placeholder="Student Name">


<br><br>


<input type="text" id="returnBookName" placeholder="Book Name">


<br><br>


<input type="date" id="returnDate">


<br><br>


<button type="button" onclick="returnBook()">
Return Book
</button>


</form>



<h2>Returned Book List</h2>


<table border="1" cellpadding="10">


<tr>

<th>Student Name</th>

<th>Book Name</th>

<th>Return Date</th>

<th>Action</th>

</tr>


<tbody id="returnList">


</tbody>


</table>



</div>


<script src="js/script.js"></script>


</body>

</html>