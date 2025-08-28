// // server.js
// const express = require('express');
// const { Pool } = require('pg');
// const app = express();
// const port = 3000;

// // PostgreSQL database connection pool
// const pool = new Pool({
//   user: 'postgres',
//   host: 'localhost',
//   database: 'lodhaadmin', // Based on the provided file [cite: 4]
//   password: 'Sagar@1',
//   port: 5432, // Default PostgreSQL port
// });

// app.use(express.json());

// // API endpoint to get today's attendance for all workers
// app.get('/api/attendance', async (req, res) => {
//   try {
//     const query = `
//       SELECT
//           l.id,
//           l.name,
//           l.room,
//           COALESCE(a.status, 'absent') AS status,
//           a.check_in_time AS "checkIn"
//       FROM
//           ad.labourers l
//       LEFT JOIN
//           ad.attendance a ON l.id = a.worker_id AND a.date = CURRENT_DATE;
//     `;
//     const { rows } = await pool.query(query);

//     // Group workers by room
//     const rooms = {};
//     rows.forEach(worker => {
//       if (!rooms[worker.room]) {
//         rooms[worker.room] = [];
//       }
//       rooms[worker.room].push(worker);
//     });

//     // Calculate attendance metrics
//     const totalWorkers = rows.length;
//     const presentWorkers = rows.filter(w => w.status === 'present').length;
//     const absentWorkers = rows.filter(w => w.status === 'absent').length;
//     const lateWorkers = rows.filter(w => w.status === 'late').length;

//     res.json({ rooms, metrics: { totalWorkers, presentWorkers, absentWorkers, lateWorkers } });
//   } catch (err) {
//     console.error('Error fetching attendance data', err);
//     res.status(500).send('Server Error');
//   }
// });

// // API endpoint to toggle a worker's status
// app.post('/api/attendance/toggle', async (req, res) => {
//   const { workerId } = req.body;
//   const today = new Date().toISOString().slice(0, 10); // 'YYYY-MM-DD'

//   try {
//     // Check if an attendance record for today exists
//     const result = await pool.query(
//       `SELECT status FROM ad.attendance WHERE worker_id = $1 AND date = $2`,
//       [workerId, today]
//     );

//     if (result.rows.length > 0) {
//       // Toggle status if record exists
//       const currentStatus = result.rows[0].status;
//       const newStatus = currentStatus === 'present' ? 'absent' : 'present';
//       await pool.query(
//         `UPDATE ad.attendance SET status = $1 WHERE worker_id = $2 AND date = $3`,
//         [newStatus, workerId, today]
//       );
//       res.json({ success: true, newStatus });
//     } else {
//       // Create a new 'present' record if none exists
//       const newStatus = 'present';
//       await pool.query(
//         `INSERT INTO ad.attendance (worker_id, date, status, check_in_time) VALUES ($1, $2, $3, NOW())`,
//         [workerId, today, newStatus]
//       );
//       res.json({ success: true, newStatus });
//     }
//   } catch (err) {
//     console.error('Error toggling worker status', err);
//     res.status(500).send('Server Error');
//   }
// });

// // API endpoint to add a new room and labourers
// app.post('/api/rooms/add', async (req, res) => {
//   const { workerCount } = req.body;

//   if (!workerCount || workerCount <= 0) {
//     return res.status(400).json({ error: 'Worker count must be a positive number.' });
//   }

//   const client = await pool.connect();
//   try {
//     await client.query('BEGIN');

//     // Find the next available room number
//     const roomResult = await client.query(`
//       SELECT COALESCE(MAX(CAST(SUBSTRING(room FROM 6) AS INTEGER)), 0) + 1 AS next_room_number
//       FROM ad.labourers;
//     `);
//     const nextRoomNumber = roomResult.rows[0].next_room_number;
//     const newRoomName = `Room ${nextRoomNumber}`;

//     // Insert new labourers and their initial attendance
//     const newWorkerIds = [];
//     for (let i = 1; i <= workerCount; i++) {
//         const workerName = `Worker ${nextRoomNumber}-${i}`;
//         const labourerInsertResult = await client.query(
//           `INSERT INTO ad.labourers (name, room, status) VALUES ($1, $2, $3) RETURNING id`,
//           [workerName, newRoomName, 'active']
//         );
//         const newWorkerId = labourerInsertResult.rows[0].id;
//         newWorkerIds.push(newWorkerId);

//         await client.query(
//           `INSERT INTO ad.attendance (worker_id, date, status, check_in_time) VALUES ($1, CURRENT_DATE, 'present', NOW())`,
//           [newWorkerId]
//         );
//     }

//     await client.query('COMMIT');
//     res.status(201).json({ success: true, newRoom: newRoomName, addedWorkers: newWorkerIds.length });
//   } catch (err) {
//     await client.query('ROLLBACK');
//     console.error('Error adding new room', err);
//     res.status(500).send('Server Error');
//   } finally {
//     client.release();
//   }
// });

// app.listen(port, () => {
//   console.log(`Server listening at http://localhost:${port}`);
// });

// server.js
const express = require('express');
const { Pool } = require('pg');
const app = express();
const port = 3000;

// PostgreSQL database connection pool
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'lodhaadmin', // Based on the provided file [cite: 4]
  password: 'Sagar@1',
  port: 5432, // Default PostgreSQL port
});

app.use(express.json());

// API endpoint to get all labourers
// API endpoint to get all labourers
app.get('/api/labourers', async (req, res) => {
  try {
    // Updated query to select from the new `ad.labourer_details` table
    // and to filter out any labourers where the room is 0.
    const query =
      'SELECT lab_id AS id, lab_name AS name, room, status FROM ad.labourer_details WHERE room <> 0';

    // Execute the query using the connection pool
    const { rows } = await pool.query(query);

    // Send the query results as a JSON response
    res.json(rows);
  } catch (err) {
    // Log the error and send a 500 status response to the client
    console.error('Error fetching labourers data:', err);
    res.status(500).send('Server Error');
  }
});

// API endpoint to get today's attendance for all workers
app.get('/api/attendance', async (req, res) => {
  try {
    // Updated query to use the correct table and column names
    const query = `
      SELECT
        l.lab_id AS id,
        l.lab_name AS name,
        l.room,
        COALESCE(a.status, 'absent') AS status,
        a.check_in_time AS "checkIn"
      FROM
        ad.labourer_details l
      LEFT JOIN
        ad.attendance a ON l.lab_id = a.worker_id AND a.date = CURRENT_DATE
      WHERE l.room <> 0;
    `;
    const { rows } = await pool.query(query);
    
    // Group workers by room
    const rooms = {};
    rows.forEach(worker => {
      if (!rooms[worker.room]) {
        rooms[worker.room] = [];
      }
      rooms[worker.room].push(worker);
    });

    // Calculate attendance metrics
    const totalWorkers = rows.length;
    const presentWorkers = rows.filter(w => w.status === 'present').length;
    const absentWorkers = rows.filter(w => w.status === 'absent').length;
    const lateWorkers = rows.filter(w => w.status === 'late').length;

    res.json({ rooms, metrics: { totalWorkers, presentWorkers, absentWorkers, lateWorkers } });
  } catch (err) {
    console.error('Error fetching attendance data', err);
    res.status(500).send('Server Error');
  }
});

// API endpoint to toggle a worker's status
app.post('/api/attendance/toggle', async (req, res) => {
  const { workerId } = req.body;
  // Get today's date in 'YYYY-MM-DD' format
  const today = new Date().toISOString().slice(0, 10);

  try {
    // Check if an attendance record for today exists for the given worker
    const result = await pool.query(
      `SELECT status FROM ad.attendance WHERE worker_id = $1 AND date = $2`,
      [workerId, today],
    );

    if (result.rows.length > 0) {
      // If a record exists, toggle the status
      const currentStatus = result.rows[0].status;
      const newStatus = currentStatus === 'present' ? 'absent' : 'present';
      await pool.query(
        `UPDATE ad.attendance SET status = $1 WHERE worker_id = $2 AND date = $3`,
        [newStatus, workerId, today],
      );
      res.json({ success: true, newStatus });
    } else {
      // If no record exists, create a new 'present' record
      const newStatus = 'present';
      await pool.query(
        `INSERT INTO ad.attendance (worker_id, date, status, check_in_time) VALUES ($1, $2, $3, NOW())`,
        [workerId, today, newStatus],
      );
      res.json({ success: true, newStatus });
    }
  } catch (err) {
    console.error('Error toggling worker status', err);
    res.status(500).send('Server Error');
  }
});

// // API endpoint to get a list of past attendance reports
// app.get('/api/reports', async (req, res) => {
//   try {
//     const query = `
//       SELECT
//         a.date AS report_date,
//         COUNT(CASE WHEN a.status = 'present' THEN 1 END) AS present_count,
//         COUNT(CASE WHEN a.status = 'absent' THEN 1 END) AS absent_count,
//         COUNT(CASE WHEN a.status = 'late' THEN 1 END) AS late_count,
//         COUNT(DISTINCT a.worker_id) AS total_workers,
//         -- Use COALESCE to ensure an empty array is returned instead of NULL
//         COALESCE(
//           JSON_AGG(
//             JSON_BUILD_OBJECT(
//               'id', l.lab_id,
//               'name', l.lab_name,
//               'designation', l.designation_trade,
//               'vendor', l.select_vendor,
//               'incharge', l.reported_to_incharge,
//               'status', a.status
//             )
//           ),
//           '[]'::JSON
//         ) AS labourers
//       FROM
//         ad.attendance a
//       JOIN
//         ad.labourer_details l ON a.worker_id = l.lab_id
//       WHERE
//         a.date >= CURRENT_DATE - INTERVAL '7 days'
//       GROUP BY
//         report_date
//       ORDER BY
//         report_date DESC;
//     `;
//     const { rows } = await pool.query(query);

//     const formattedReports = rows.map(row => ({
//       title: `Daily Attendance Report - ${new Date(row.report_date).toLocaleDateString()}`,

//       date: row.report_date,
//       metrics: {
//         present: parseInt(row.present_count),
//         absent: parseInt(row.absent_count),
//         late: parseInt(row.late_count),
//         total: parseInt(row.total_workers),
//       },
//       // The labourers array is now directly available from the query
//       labourers: row.labourers,
//     }));

//     res.json(formattedReports);
//   } catch (err) {
//     console.error("Error fetching reports:", err);
//     res.status(500).json({ error: "An error occurred while fetching reports." });
//   }
// });

// API endpoint to get a list of past attendance reports
app.get('/api/reports', async (req, res) => {
  try {
    const query = `
      SELECT
  a.date AS report_date,
  (SELECT COUNT(*) FROM ad.attendance WHERE date = a.date AND status = 'present') AS present_count,
  (SELECT COUNT(*) FROM ad.attendance WHERE date = a.date AND status = 'absent') AS absent_count,
  (SELECT COUNT(*) FROM ad.attendance WHERE date = a.date AND status = 'late') AS late_count,
  (SELECT COUNT(*) FROM ad.labourer_details) AS total_workers,

  COALESCE(
    JSON_AGG(
      JSON_BUILD_OBJECT(
        'id', l.lab_id,
        'name', l.lab_name,
        'designation', l.designation_trade,
        'vendor', l.select_vendor,
        'incharge', l.reported_to_incharge,
        'status', COALESCE(a.status, 'absent')
      )
    ),
    '[]'::JSON
  ) AS labourers
FROM
  ad.labourer_details l
LEFT JOIN
  ad.attendance a ON a.worker_id = l.lab_id
WHERE
  a.date >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY
  report_date
ORDER BY
  report_date DESC;
    `;
    const { rows } = await pool.query(query);

    const formattedReports = rows.map(row => ({
      title: `Daily Attendance Report - ${new Date(
        row.report_date,
      ).toLocaleDateString()}`,
      date: row.report_date,
      metrics: {
        present: parseInt(row.present_count),
        absent: parseInt(row.absent_count),
        late: parseInt(row.late_count),
        total: parseInt(row.total_workers),
      },
      labourers: row.labourers,
    }));

    res.json(formattedReports);
  } catch (err) {
    console.error('Error fetching reports:', err);
    res
      .status(500)
      .json({ error: 'An error occurred while fetching reports.' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening at http://localhost:${port}`);
});
