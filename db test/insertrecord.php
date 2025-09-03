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

$first_name = $_POST['first_name'];
$user_password = $_POST['password'];

$sql = "INSERT INTO users (first_name, password) VALUES ('$first_name', '$user_password')";
if ($conn->query($sql) === TRUE) {
    header("Location: displayrecords.php");
    exit();
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>
