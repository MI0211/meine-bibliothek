import sqlite3 
from config import DATENBANK

sql_create = """
    CREATE TABLE IF NOT EXISTS list(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titel TEXT NOT NULL,
        autor TEXT NOT NULL
    ) 
"""

conn = sqlite3.connect(DATENBANK)
conn.execute(sql_create)
conn.commit()
conn.close()

print("Datenbank und Tabelle ist erfolgreich erzeugt!")


