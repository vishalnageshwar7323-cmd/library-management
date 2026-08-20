<!DOCTYPE html>
<html>

<head>

<title>Books</title>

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


<h1>Books Management</h1>


<h2>Add New Book</h2>



<input type="text" id="bookName" placeholder="Book Name">

<br><br>


<input type="text" id="author" placeholder="Author Name">

<br><br>


<button type="button" onclick="addBook()">
Add Book
</button>



<h2>Book List</h2>
<input type="text" id="searchBook" placeholder="Search Book Name">

<button type="button" onclick="searchBook()">
Search
</button>


<br><br>



<table border="1" cellpadding="10">


<tr>

<th>Book Name</th>

<th>Author</th>

<th>Action</th>

</tr>



<tbody id="bookList">


</tbody>



</table>



</div>



<script src="js/script.js"></script>


</body>

</html>
