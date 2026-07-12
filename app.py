from flask import Flask, render_template, request, redirect, url_for, jsonify
from db_utils import get_all_books, add_book, delete_book, update_book

app = Flask(__name__)
DATENBANK = "bibliothek.db"

@app.route("/")
def index():
    buecher = get_all_books()
    return render_template("index.html", buecher=buecher)

@app.route("/add", methods=["POST"])
def add():
    titel = request.form.get("titel")
    autor = request.form.get("autor")
    if titel and autor:
        add_book(titel, autor)
    return redirect(url_for("index"))
    

@app.route("/delete/<int:id>", methods=["DELETE", "POST"])
def delete(id):
    try:
        delete_book(id)
        return jsonify({"sucess": True})
    except Exception as e:
        return jsonify({"sucess": False, "error": str(e)}), 500


@app.route("/update", methods=["POST"])
def update():
    data = request.json
    id = data.get("id")
    titel = data.get("titel")
    autor = data.get("autor")

    if id and titel and autor:
        update_book(id, titel, autor)
        return jsonify({"status":"sucess"})

    return jsonify({"status":"error"}), 400

if __name__ == "__main__":
    app.run(debug=True)