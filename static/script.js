// =========================================================================
// 0. GLOBALE VARIABLEN
// =========================================================================
let bookIdToDelete = null; // Speichert die ID des zu löschenden Buches

// =========================================================================
// 1. SYSTEM-INITIALISIERUNG (Wird ausgeführt, sobald HTML geladen ist)
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Registrierung der Event-Listener für das Buch-Hinzufügen-Modal
    const modal = document.getElementById('addBookModal');
    const addBtn = document.querySelector('.add-btn');
    const closeBtn = document.getElementById('closeModalBtn');

    // Öffnet das Modal, wenn der Plus-Button geklickt wird
    if (addBtn && modal) {
        addBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
    }

    // Schließt das Modal, wenn das (X) geklickt wird
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Registrierung der Event-Listener für das Löschen-Bestätigungs-Modal
    const deleteModal = document.getElementById('deleteConfirmModal');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

    // Schließt das Löschen-Modal, wenn auf Abbrechen geklickt wird
    if (cancelDeleteBtn && deleteModal) {
        cancelDeleteBtn.addEventListener('click', () => {
            deleteModal.style.display = 'none';
        });
    }

    // Sendet den Löschauftrag per Fetch, wenn bestätigt wird
    if (confirmDeleteBtn && deleteModal) {
        confirmDeleteBtn.addEventListener('click', async () => {
            if (bookIdToDelete) {
                const response = await fetch(`/delete/${bookIdToDelete}`, { method: 'POST' });
                if (response.ok) {
                    const row = document.getElementById('row-' + bookIdToDelete);
                    if (row) row.remove(); // Entfernt die Zeile sofort ohne Neuladen
                }
                deleteModal.style.display = 'none';
                bookIdToDelete = null;
            }
        });
    }

    // Schließt Modals, wenn außerhalb der Box geklickt wird
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
        if (event.target === deleteModal) {
            deleteModal.style.display = 'none';
        }
    });

    // Initialisierung der Event-Listener für die Tabellen-Bearbeiten-Buttons
    attachEditListeners();
});

// =========================================================================
// 2. FUNKTIONEN FÜR DIE TABELLEN-STEUERUNG (Update & Listeners)
// =========================================================================

// Funktion zum Öffnen des Löschen-Modals (Fügt den Buchtitel dynamisch in den Span ein)
function openDeleteModal(id, titel) {
    bookIdToDelete = id;
    
    // Sucht den leeren Span im Modal und befüllt ihn mit dem aktuellen Buchtitel
    const nameSpan = document.getElementById('deleteBookName');
    if (nameSpan && titel) {
        nameSpan.innerText = `"${titel}"`;
    }

    const deleteModal = document.getElementById('deleteConfirmModal');
    if (deleteModal) {
        deleteModal.style.display = 'flex';
    }
}

// Funktion zum Hinzufügen der Event-Listener auf alle Bearbeiten-Buttons
function attachEditListeners() {
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.onclick = function() {
            const id = this.getAttribute('data-id');
            const row = document.getElementById('row-' + id);
            
            // Alle ANDEREN Edit-Buttons und Löschen-Buttons deaktivieren
            document.querySelectorAll('.book-table .edit-btn, .book-table .delete-trigger').forEach(el => {
                if (!row.contains(el)) {
                    el.disabled = true;
                }
            });

            const titelCell = row.querySelector('.titel-cell');
            const autorCell = row.querySelector('.autor-cell');

            // Zeilen in Eingabefelder umwandeln
            titelCell.innerHTML = `<input type="text" id="titel-${id}" class="edit-input" value="${titelCell.innerText}">`;
            autorCell.innerHTML = `<input type="text" id="autor-${id}" class="edit-input" value="${autorCell.innerText}">`;

            // Button auf save.svg ändern
            row.querySelector('.actions-cell').innerHTML = 
                `<button type="button" class="icon-btn" onclick="saveRow('${id}')">
                    <img src="static/images/save.svg" alt="Speichern" width="20" height="20">
                 </button>`;
        };
    });
}

// Funktion zum Speichern der bearbeiteten Zeile (Fetch)
async function saveRow(id) {
    const titel = document.getElementById('titel-' + id).value;
    const autor = document.getElementById('autor-' + id).value;

    // Daten asynchron an den Server senden
    const response = await fetch('/update', {
        method: 'POST',
        headers: {'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id, titel: titel, autor: autor })
    });

    if (response.ok) {
        const row = document.getElementById('row-' + id);

        // Text aktualisieren
        row.querySelector('.titel-cell').innerText = titel;
        row.querySelector('.autor-cell').innerText = autor;

        // Maskiert einfache Anführungszeichen im Titel, um JS-Fehler im generierten HTML zu vermeiden
        const safeTitel = titel.replace(/'/g, "\\'");

        // Nach dem Speichern die Pfade auf .svg zurücksetzen (Inkl. korrektem openDeleteModal-Aufruf)
        row.querySelector('.actions-cell').innerHTML = 
            `<button type="button" class="edit-btn icon-btn" data-id="${id}">
                <img src="static/images/edit.svg" alt="Bearbeiten" width="20" height="20">
            </button>
            <button type="button" class="delete-trigger icon-btn" onclick="openDeleteModal('${id}', '${safeTitel}')">
                <img src="static/images/delete.svg" alt="Löschen" width="20" height="20">      
            </button>`;

        // Alle Buttons wieder aktivieren
        document.querySelectorAll('.book-table .edit-btn, .book-table .delete-trigger').forEach(btn => btn.disabled = false);
        
        attachEditListeners();
    }
}

// =========================================================================
// 3. FUNKTION FÜR DIE SUCHE (Live Search)
// =========================================================================
function searchTable() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toLowerCase();
    const rows = document.querySelectorAll('.book-table tbody tr');

    rows.forEach(row => {
        const titelCell = row.querySelector('.titel-cell');
        const autorCell = row.querySelector('.autor-cell');
        
        // Sicherstellen, dass die Zellen existieren (verhindert JS-Fehler)
        if (titelCell && autorCell) {
            const titel = titelCell.innerText.toLowerCase();
            const autor = autorCell.innerText.toLowerCase();
            
            if (titel.includes(filter) || autor.includes(filter)) {
                row.classList.remove('hidden-row'); // Zeile anzeigen
            } else {
                row.classList.add('hidden-row');    // Zeile ausblenden
            }
        }
    });
}