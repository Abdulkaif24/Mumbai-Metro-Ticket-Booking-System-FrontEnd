<?php
$servername = "localhost";
$username = "root";
$password = "kaif@admin1234"; // ✅ Use your actual MySQL password
$dbname = "metrodb";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get POST data
$origin = $_POST['origin'];
$destination = $_POST['destination'];
$mobile = $_POST['mobile'];
$ticket_count = $_POST['ticket_count'];
$total_fare = $_POST['total_fare'];

// Insert
$sql = "INSERT INTO bookings (origin, destination, mobile, ticket_count, total_fare)
        VALUES ('$origin', '$destination', '$mobile', '$ticket_count', '$total_fare')";

if ($conn->query($sql) === TRUE) {
    echo "Booking successful.";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>
