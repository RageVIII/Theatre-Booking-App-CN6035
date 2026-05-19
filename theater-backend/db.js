const mysql = require('mysql2');

// Ρυθμίσεις σύνδεσης με τη βάση δεδομένων (XAMPP defaults)
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Προεπιλεγμένο username του XAMPP
    password: '',      // Προεπιλεγμένος κωδικός (κενός)
    database: 'theatre_reservations' // Το όνομα της βάσης που φτιάξαμε
});

// Εκκίνηση της σύνδεσης
connection.connect((error) => {
    if (error) {
        console.error('Σφάλμα σύνδεσης στη MariaDB:', error);
        return;
    }
    console.log('Επιτυχής σύνδεση στη βάση MariaDB!');
});

// Εξάγουμε τη σύνδεση για να τη χρησιμοποιήσουμε σε άλλα αρχεία
module.exports = connection;