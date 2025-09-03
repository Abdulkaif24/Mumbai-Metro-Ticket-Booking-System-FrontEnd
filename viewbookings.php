<?php
$servername = "localhost";
$username = "root";
$password = "admin123"; // your password
$dbname = "metrodb";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

$result = $conn->query("SELECT * FROM bookings");
?>

<!DOCTYPE html>
<html>
<head>
  <title>All Metro Bookings</title>
  <style>
    table { border-collapse: collapse; width: 80%; margin: 20px auto; }
    th, td { border: 1px solid #999; padding: 8px; text-align: center; }
    th { background: #222; color: white; }
  </style>
</head>
<body>
  <h2 style="text-align:center;">All Bookings</h2>
  <table>
    <tr>
      <th>ID</th>
      <th>Origin</th>
      <th>Destination</th>
      <th>Mobile</th>
      <th>Tickets</th>
      <th>Total Fare</th>
    </tr>
    <?php while ($row = $result->fetch_assoc()) { ?>
      <tr>
        <td><?= $row['id'] ?></td>
        <td><?= $row['origin'] ?></td>
        <td><?= $row['destination'] ?></td>
        <td><?= $row['mobile'] ?></td>
        <td><?= $row['ticket_count'] ?></td>
        <td>₹<?= $row['total_fare'] ?></td>
      </tr>
    <?php } ?>
  </table>
</body>
</html>

<?php
$conn->close();
?>
