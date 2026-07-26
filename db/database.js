const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./flights.db");

db.serialize(() => {

  db.run(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      route TEXT,
      total_cost INTEGER,
      status TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS flights (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT,
      destination TEXT,
      duration REAL,
      price INTEGER,
      airline TEXT,
      available_seats INTEGER
    )
  `);

  db.get("SELECT COUNT(*) as count FROM flights", (err, row) => {
    if (row.count === 0) {
      db.run(`
INSERT INTO flights (source, destination, duration, price, airline, available_seats)
VALUES
('NYC','LON',7.5,45000,'British Airways',40),
('LON','PAR',1.2,12000,'Air France',35),
('PAR','BER',1.5,15000,'Lufthansa',30),
('BER','ROM',2.0,18000,'ITA Airways',28),
('ROM','MAD',2.5,20000,'Iberia',32),
('MAD','LIS',1.0,10000,'TAP Air Portugal',25),
('LIS','AMS',2.5,22000,'KLM',30),
('AMS','BRU',0.8,9000,'Brussels Airlines',20),
('BRU','ZRH',1.2,14000,'Swiss',18),
('ZRH','VIE',1.3,13000,'Austrian Airlines',22),
('VIE','PRG',0.9,9000,'Ryanair',25),
('PRG','BUD',1.0,9500,'Wizz Air',24),
('BUD','ATH',2.0,17000,'Aegean Airlines',26),
('ATH','IST',1.4,15000,'Turkish Airlines',30),
('IST','DXB',4.5,28000,'Emirates',35),
('DXB','DOH',1.1,12000,'Qatar Airways',28),
('DOH','SIN',7.5,42000,'Singapore Airlines',32),
('SIN','BKK',2.2,18000,'Thai Airways',30),
('BKK','KUL',2.0,15000,'Malaysia Airlines',22),
('KUL','CGK',2.1,16000,'AirAsia',25),
('CGK','MNL',4.0,26000,'Philippine Airlines',20),
('MNL','HKG',2.3,18000,'Cathay Pacific',30),
('HKG','PEK',3.4,24000,'Air China',26),
('PEK','ICN',2.1,19000,'Korean Air',28),
('ICN','NRT',2.4,21000,'Japan Airlines',30),
('NRT','SYD',9.5,52000,'Qantas',35),
('SYD','AKL',3.1,26000,'Air New Zealand',22),
('AKL','LAX',12.0,68000,'Air New Zealand',30),
('LAX','SFO',1.2,9000,'United Airlines',40),
('SFO','SEA',2.0,12000,'Alaska Airlines',28),
('SEA','CHI',4.2,25000,'Delta Airlines',35),
('CHI','TOR',1.8,15000,'Air Canada',24),
('TOR','NYC',1.5,14000,'American Airlines',30),
('NYC','MEX',5.2,30000,'Aeromexico',25),
('MEX','GRU',9.0,52000,'LATAM',28),
('GRU','EZE',2.8,22000,'LATAM',20),
('EZE','SCL',2.0,18000,'Sky Airline',22),
('SCL','LIM',3.0,24000,'LATAM',24),
('LIM','BOG',3.1,22000,'Avianca',26),
('BOG','MIA',3.5,28000,'American Airlines',30),
('MIA','NYC',3.0,23000,'Delta Airlines',35);
`);
       
      console.log("Flights inserted ✅");
    }
  });

});

module.exports = db;