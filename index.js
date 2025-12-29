const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const con = mysql.createConnection({
		"host": "sql12.freesqldatabase.com",
		"user": "sql12813115",
		"password": "YGQTWegD6x",
		"database": "sql12813115"
	});

app.post("/ss", (req,res) => {
		let data = [req.body.rno, req.body.name, req.body.marks];
		let sql = "insert into student values(?,?,?)";
		con.query(sql, data, (error,response) => {
			if(error) res.send(error);
			else	  res.send(response);
		});
	});

app.get("/gs", (req,res) => {
		let sql = "select rno, name, marks from student";
		con.query(sql, (error,response) => {
			if(error) res.send(error);
			else	  res.send(response);
		});
	});

app.delete("/ds", (req,res) => {
		let data = [req.body.rno];
		let sql = "delete from student where rno = ?";
		con.query(sql, data, (error,response) => {
			if(error) res.send(error);
			else	  res.send(response);
		});
	})

app.put("/us", (req,res) => {
		let data = [req.body.name, req.body.marks, req.body.rno];
		let sql = "update student set name = ?, marks = ? where rno = ?";
		con.query(sql, data, (error,response) => {
			if(error) res.send(error);
			else	  res.send(response);
		});
	})

app.listen(9000, () => {console.log("ready @ 9000 ");});