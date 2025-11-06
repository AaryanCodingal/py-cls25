var mysql = require("mysql");

// Create a connection to your XAMPP MySQL
var connection = mysql.createConnection({
host: "localhost", // XAMPP default host
user: "root", // XAMPP default username
password: "", // usually empty in XAMPP
database: "school" // your database name
});

// Connect and run queries
connection.connect((err) => {
if (err) throw err;

console.log("✅ Connected to XAMPP MySQL!");

// Create table if it doesn’t exist

var createSQL = `

CREATE TABLE IF NOT EXISTS Student1(

Student_ID INT AUTO_INCREMENT PRIMARY KEY,

Student_FirstName VARCHAR(255),

Student_LastName VARCHAR(255),

Student_City VARCHAR(255)

)`;

connection.query(createSQL, (err, result) => {

if (err) throw err;

console.log("🎉 Table 'Student1' created (if it didn't exist)");
var insertSQL =`INSERT INTO STUDENT1 (Student_FirstName, Student_LastName, Student_City) VALUES    ('John','Doe','Mumbai'),('Ava','Fernandes','Goa'),('Ravi','Kumar','Delhi') `;

connection.query(insertSQL, (err, result) => {
if (err) throw err;
console.log("✅ Records inserted into Student1 table");
});
});
});
