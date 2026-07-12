# Meine Bibliothek 📚

Ein minimalistisches Webanwendung-Projekt zur Verwaltung einer persönlichen Büchersammlung. Das Projekt kombiniert ein einfaches, intuitives UI/UX-Design mit funktionaler Schlichtheit.

Dieses Projekt wurde im Rahmen der Weiterbildung bei IBB für das Fach GUI erstellt.

[Hier Live-Demo ansehen](RENDER_LINK_WIRD_HIER_STEHEN)

## ✨ Features
*   CRUD-Operationen: Vollständiges Hinzufügen, Anzeigen und Löschen von Büchern.
*   Live-Suche: Dynamische Echtzeit-Suche nach Buchtiteln oder Autoren via JavaScript.
*   Interaktive Modals: Benutzerdefinierte Bestätigungsfenster beim Löschen von Büchern.
*   Einfaches UI/UX: Ein klares, schnörkelloses Design für eine intuitive Bedienung.

## 🛠️ Tech Stack
*   Backend: Python 3, Flask, SQLite (Datenbank)
*   Frontend: HTML5, CSS3, JavaScript (für Modals und Live-Suche)

---

## 🚀 Lokale Installation und Start

Befolgen Sie diese Schritte, um das Projekt lokal auf Ihrem Computer auszuführen. Die Befehle im Visual Studio Code Terminal eingeben:

### 1. Repository klonen
`git clone https://github.com/MI0211/flask-library-app.git`
`cd flask-library-app`

### 2. Virtuelle Umgebung (venv) erstellen
`python -m venv venv`

### 3. Virtuelle Umgebung aktivieren
*   Windows: `venv\Scripts\activate`
*   Mac/Linux: `source venv/bin/activate`

### 4. Abhängigkeiten installieren
`pip install -r requirements.txt`

### 5. Anwendung starten
`python app.py`

Nach dem Start läuft die App unter `http://127.0.0.1:5000/` in Ihrem Browser.
---

## 📈 Nächste Schritte (Roadmap)

Das Projekt wird aktiv weiterentwickelt. Folgende Features sind für die nächsten Versionen geplant:

1. **Login & Registrierung:** Einführung einer Benutzerauthentifizierung, damit jeder Nutzer seine eigene private Bibliothek verwalten kann.
2. **Favoriten-System (Herz-Icon):** Möglichkeit, Bücher als Favoriten zu markieren und eine gefilterте Ansicht aufzurufen, die nur die Lieblingsbücher anzeigt.
3. **Massenlöschung (Bulk Delete):** Implementierung von Checkboxen in der Tabelle, um mehrere Bücher gleichzeitig auszuwählen und mit einem Klick zu löschen.
4. **Detailansichten (Autoren- & Buchseiten):** Beim Klick auf ein Buch oder einen Autor öffnet sich eine Detailseite mit zusätzlichen Informationen (z. B. Autorenbiografie, Cover-Bilder, verschiedene Einband-Ausführungen).