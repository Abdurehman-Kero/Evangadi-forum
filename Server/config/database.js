const mysql = require("mysql2");
// Pool manage multiple connections
var pool = mysql.createPool({
  connectionLimit: 10,
  host: "localhost",
    port: 8889,
  user: "abdu",
  password: "87654321",
  database: "evangadi-forum",
});

pool.getConnection(function (err, connection) {
  if (err) {
    console.log("❌ DB Connection Failed:", err.message);
    process.exit(1);
  }
  console.log("✅ DB is Connected");
  connection.release();

  // Call async function
  createTables();
});
let registration = `CREATE TABLE if not exists registration(
    user_id int auto_increment,
    user_name varchar(255) not null,
    user_email varchar(255) not null,
    user_password varchar(255) not null,
    PRIMARY KEY (user_id)
)`;

let profile = `CREATE TABLE if not exists profile(
    user_profile_id int auto_increment,
    user_id int not null,
    first_name varchar(255) not null,
    last_name varchar(255) not null,
    PRIMARY KEY(user_profile_id),
    FOREIGN KEY (user_id) REFERENCES registration(user_id)
)`;

let question = `CREATE TABLE if not exists question(
    question_id int auto_increment,question varchar(255) not null,
    question_description varchar(255),
    question_code_block varchar(255),
    tags varchar(255),
    post_id varchar(255) not null,
    user_id int not null,
    PRIMARY KEY(question_id),
    UNIQUE KEY (post_id),
    FOREIGN KEY (user_id) REFERENCES registration(user_id)
)`;

let answer = `CREATE TABLE if not exists answer(
    answer_id int auto_increment,
    answer varchar(255) not null,
    answer_code_block varchar(255),
    user_id int not null,
    question_id int not null,
    PRIMARY KEY(answer_id),
    FOREIGN KEY (user_id) REFERENCES registration(user_id),
    FOREIGN KEY (question_id) REFERENCES question(question_id)
)`;
async function createTables() {
  try {
    await pool.promise().query(registration);
    console.log("registration table is created");

    await pool.promise().query(profile);
    console.log("profile table is created");

    await pool.promise().query(question);
    console.log("question table is created");

    await pool.promise().query(answer);
    console.log("answer table is created");
  } catch (err) {
    console.log("Error:", err.message);
    throw err;
  }
}

// Call it
createTables();
module.exports = pool;
