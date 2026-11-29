-- Used to create the prisma database

CREATE TABLE Stylists (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  salon-name   TEXT    NOT NULL,
  location     TEXT    NOT NULL,
  email        VARCHAR(150) NOT NULL, 
  password     TEXT    NOT NULL, 
  specialties  TEXT    NOT NULL CHECK (specialties IN ('Braids', 'Curly Hair', 'Color', 'Extensions', 'Barber', 'Locs', 'Natural Hair', 'Bridal', 'Extensions', 'Haircuts')),
  bio          VARCHAR(250)  
);