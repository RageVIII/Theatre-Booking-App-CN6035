const bcrypt = require('bcrypt'); // Για την κρυπτογράφηση των κωδικών
const jwt = require('jsonwebtoken'); // Για τη δημιουργία των tokens σύνδεσης
const express = require('express');
const cors = require('cors');
const db = require('./db'); // Φέρνουμε τη σύνδεση από το db.js

const app = express();
const PORT = 3001; 

// Middlewares
app.use(cors()); // Επιτρέπει στο React Native να επικοινωνεί με το backend
app.use(express.json()); // Μας επιτρέπει να διαβάζουμε JSON δεδομένα

// ΚΑΤΑΣΚΟΠΟΣ: Log αιτημάτων στο CMD για να βλέπουμε τη δραστηριότητα
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] Αίτημα: ${req.method} ${req.url}`);
    next();
});

// ==========================================
// Middleware για έλεγχο του JWT Token
// ==========================================
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Δεν βρέθηκε token πρόσβασης.' });
    }

    jwt.verify(token, 'secret_key_123', (err, user) => {
        if (err) return res.status(403).json({ error: 'Το token δεν είναι έγκυρο.' });
        req.user = user;
        next();
    });
};

// ==========================================
// 1. Endpoints για Παραστάσεις & Θέατρα
// ==========================================

// Επιστροφή λίστας θεάτρων [cite: 34]
app.get('/theatres', (req, res) => {
    db.query('SELECT * FROM theatres', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Επιστροφή λίστας παραστάσεων [cite: 35]
app.get('/shows', (req, res) => {
    const theatreId = req.query.theatreId; 
    let query = 'SELECT * FROM shows';
    let params = [];

    if (theatreId) {
        query += ' WHERE theatre_id = ?';
        params.push(theatreId);
    }

    db.query(query, params, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Διαθέσιμες ημερομηνίες/ώρες για συγκεκριμένη παράσταση [cite: 36, 53]
app.get('/showtimes', (req, res) => {
    const showId = req.query.showId;
    let query = 'SELECT * FROM showtimes WHERE show_id = ?';
    db.query(query, [showId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// ==========================================
// 2. Endpoints για Χρήστες (Register / Login)
// ==========================================

// Δημιουργία νέου χρήστη με hashed password [cite: 32, 47]
app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
        db.query(query, [name, email, hashedPassword], (err, result) => {
            if (err) return res.status(400).json({ error: 'Το email χρησιμοποιείται ήδη.' });
            res.status(201).json({ message: 'Ο χρήστης δημιουργήθηκε επιτυχώς!' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Σφάλμα διακομιστή.' });
    }
});

// Σύνδεση χρήστη και επιστροφή JWT [cite: 33, 41]
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err || results.length === 0) {
            return res.status(401).json({ error: 'Λανθασμένο email ή κωδικός.' });
        }
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            const token = jwt.sign({ id: user.user_id }, 'secret_key_123', { expiresIn: '2h' });
            // ΕΠΙΣΤΡΕΦΟΥΜΕ ΚΑΙ ΤΟ user_id ΓΙΑ ΤΟ ASYNC STORAGE ΣΤΟ ΚΙΝΗΤΟ
            res.json({ 
                message: 'Επιτυχής σύνδεση!', 
                token, 
                userId: user.user_id 
            });
        } else {
            res.status(401).json({ error: 'Λανθασμένο email ή κωδικός.' });
        }
    });
});

// ==========================================
// 3. Endpoints για Κρατήσεις (Reservations)
// ==========================================

// Δημιουργία Κράτησης [cite: 38, 55]
app.post('/reservations', (req, res) => {
    const { userId, showId, showTimeId } = req.body; 
    
    // DEBUG LOG: Για να βλέπουμε αν το κινητό στέλνει undefined
    console.log("Λήψη νέας κράτησης:", { userId, showId, showTimeId });

    if (!showId || showId === 'undefined') {
        return res.status(400).json({ error: 'Το showId λείπει! Η κράτηση δεν μπορεί να ολοκληρωθεί.' });
    }

    const query = 'INSERT INTO reservations (user_id, show_id, show_time_id) VALUES (?, ?, ?)';
    db.query(query, [userId, showId, showTimeId], (err, result) => {
        if (err) {
            console.error("SQL ERROR:", err);
            return res.status(500).json({ error: 'Σφάλμα κατά την αποθήκευση στη βάση.' });
        }
        res.status(201).json({ message: 'Επιτυχία!', reservationId: result.insertId });
    });
});

// Επιστροφή κρατήσεων συγκεκριμένου χρήστη (Ιστορικό) [cite: 39]
app.get('/user/reservations/:userId', (req, res) => {
    const userId = req.params.userId;
    // Χρησιμοποιούμε JOIN για να φέρουμε και τον τίτλο της παράστασης [cite: 9]
    const query = `
        SELECT r.reservation_id, s.title, st.show_date, st.show_time 
        FROM reservations r
        JOIN shows s ON r.show_id = s.show_id
        JOIN showtimes st ON r.show_time_id = st.show_time_id
        WHERE r.user_id = ?
        ORDER BY st.show_date DESC
    `;
    db.query(query, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Ακύρωση Κράτησης [cite: 28, 38]
app.delete('/reservations/:id', (req, res) => {
    const resId = req.params.id;
    db.query('DELETE FROM reservations WHERE reservation_id = ?', [resId], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Η κράτηση ακυρώθηκε." });
    });
});

// ==========================================
// Εκκίνηση του Server
// ==========================================
app.listen(PORT, '0.0.0.0', () => {
    console.log("------------------------------------------");
    console.log(`Ο Server τρέχει στην πόρτα ${PORT}`);
    console.log("------------------------------------------");
});