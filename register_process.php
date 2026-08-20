<?php

include "config.php";


$username = $_POST['username'];
$password = $_POST['password'];


$query = "INSERT INTO users(username,password) VALUES('$username','$password')";


$result = mysqli_query($conn,$query);


if($result)
{
    echo "Registration Successful";
    echo "<br>";
    echo "<a href='index.php'>Login Now</a>";
}

else
{
    echo "Registration Failed";
}

?>