-- Used to create the prisma database

CREATE TABLE Stylists (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  name         TEXT    NOT NULL,
  location     TEXT    NOT NULL,
  email        VARCHAR(150) NOT NULL UNIQUE,
  passwordHash TEXT    NOT NULL,
  specialties  TEXT    NOT NULL,
  bio          TEXT    NOT NULL
);

ALTER TABLE Stylists ADD COLUMN email VARCHAR(150) NOT NULL UNIQUE; 
ALTER TABLE Stylists ADD COLUMN passwordHash TEXT NOT NULL; 

CREATE TABLE Users (
  id           INTEGER      PRIMARY KEY AUTOINCREMENT, 
  username     TEXT         NOT NULL UNIQUE, 
  email        VARCHAR(150) NOT NULL UNIQUE, 
  passwordHash TEXT         NOT NuLL
);