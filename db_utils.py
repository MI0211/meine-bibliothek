import sqlite3 
from config import DATENBANK

def get_db_connection():
    conn = sqlite3.connect(DATENBANK)
    conn.row_factory = sqlite3.Row 
    return conn

def get_all_books():
    conn = get_db_connection()
    buecher = conn.execute("SELECT * FROM list").fetchall()
    conn.close()
    return buecher

def add_book(titel, autor):
    conn = get_db_connection()
    conn.execute("INSERT INTO list (titel,autor) VALUES (?, ?)", (titel, autor))
    conn.commit()
    conn.close()

def delete_book(id):
    conn = get_db_connection()
    conn.execute("DELETE FROM list WHERE id = ?", [id])
    conn.commit()
    conn.close()

def update_book(id, titel, autor):
    conn = get_db_connection()
    conn.execute("UPDATE list SET titel = ?, autor = ? WHERE id = ?", (titel, autor, id))
    conn.commit()
    conn.close()
