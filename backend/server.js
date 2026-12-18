const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "YOUR_MYSQL_PASSWORD",
  database: "skia_db"
});

db.connect((err) => {
  if (err) {
    console.log("❌ Database error:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

app.get("/", (req, res) => {
  res.send("🚀 SKIA Backend Running");
});

app.get("/api/dashboard", (req, res) => {
  const metricsQuery = "SELECT * FROM system_metrics ORDER BY id DESC LIMIT 1";
  const zonesQuery = "SELECT * FROM field_zones ORDER BY zone_id ASC";
  const alertsQuery = "SELECT * FROM alerts ORDER BY id DESC";

  db.query(metricsQuery, (err, metricsResult) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    db.query(zonesQuery, (err, zonesResult) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      db.query(alertsQuery, (err, alertsResult) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        res.json({
          metrics: metricsResult[0],
          zones: zonesResult,
          alerts: alertsResult
        });
      });
    });
  });
});

app.listen(3000, () => {
  console.log("🔥 Server running at http://localhost:3000");
});