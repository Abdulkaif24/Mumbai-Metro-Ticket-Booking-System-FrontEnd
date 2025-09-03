<?php
// ✅ Use your own MySQL host and credentials here
$servername = "127.0.0.1"; // or your custom host
$username = "your_username";
$password = "your_password";
$dbname = "mydb";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "SELECT * FROM users";
$result = $conn->query($sql);
?>

<!-- HTML for displaying results -->
