from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# ================= DB CONNECT =================
def connect_db():
    return sqlite3.connect("library.db")

# ================= CREATE TABLE =================
conn = connect_db()
c = conn.cursor()
c.execute("""
CREATE TABLE IF NOT EXISTS borrow (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    standard TEXT,
    book TEXT,
    borrow_date TEXT,
    return_date TEXT,
    mobile TEXT
)
""")
conn.commit()
conn.close()

# ================= LOGIN =================
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    if username == "admin" and password == "admin@12321":
        return jsonify({"status": "success"})
    else:
        return jsonify({"status": "fail"})

# ================= BORROW =================
@app.route("/borrow", methods=["POST"])
def borrow():
    data = request.json
    conn = connect_db()
    c = conn.cursor()

    borrow_date = datetime.now().strftime("%Y-%m-%d")

    c.execute(
        "INSERT INTO borrow (name, standard, book, borrow_date, mobile) VALUES (?, ?, ?, ?, ?)",
        (data["name"], data["standard"], data["book"], borrow_date, data.get("mobile",""))
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Saved Successfully ✅", "borrow_date": borrow_date})

# ================= GET DATA =================
@app.route("/getdata", methods=["GET"])
def get_data():
    conn = connect_db()
    c = conn.cursor()

    c.execute("SELECT * FROM borrow")
    rows = c.fetchall()
    conn.close()

    result = []

    for row in rows:
        borrow_date = row[4]
        return_date = row[5]
        mobile = row[6] if row[6] else ""

        status = "On Time"
        late_days = 0
        charge = 0

        # ✅ Due date logic
        due_date = None
        overdue = False

        if borrow_date:
            borrow_dt = datetime.strptime(borrow_date, "%Y-%m-%d")
            due_dt = borrow_dt + timedelta(days=7)
            due_date = due_dt.strftime("%Y-%m-%d")

            if not return_date and datetime.now() > due_dt:
                overdue = True

        # ✅ Late calculation
        if return_date and borrow_date:
            borrow_dt = datetime.strptime(borrow_date, "%Y-%m-%d")
            return_dt = datetime.strptime(return_date, "%Y-%m-%d")

            diff_days = (return_dt - borrow_dt).days
            late_days = max(0, diff_days - 7)

            if late_days > 0:
                status = "Late"
                charge = late_days * 1

        result.append({
            "id": row[0],
            "name": row[1],
            "standard": row[2],
            "book": row[3],
            "borrow_date": borrow_date,
            "return_date": return_date,
            "mobile": mobile,
            "status": status,
            "late_days": late_days,
            "charge": charge,
            "due_date": due_date,     # ✅ NEW
            "overdue": overdue       # ✅ NEW
        })

    return jsonify(result)

# ================= DELETE =================
@app.route("/delete/<int:id>", methods=["DELETE"])
def delete_data(id):
    conn = connect_db()
    c = conn.cursor()
    c.execute("DELETE FROM borrow WHERE id=?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Deleted ✅"})

# ================= UPDATE =================
@app.route("/update/<int:id>", methods=["PUT"])
def update_data(id):
    data = request.json
    conn = connect_db()
    c = conn.cursor()

    c.execute("""
        UPDATE borrow
        SET name=?, standard=?, book=?
        WHERE id=?
    """, (data["name"], data["standard"], data["book"], id))

    conn.commit()
    conn.close()
    return jsonify({"message": "Updated ✅"})

# ================= UPDATE RETURN =================
@app.route("/updateReturn/<int:id>", methods=["POST"])
def update_return(id):
    data = request.json
    return_date = data.get("return_date")

    conn = connect_db()
    c = conn.cursor()
    c.execute("UPDATE borrow SET return_date=? WHERE id=?", (return_date, id))
    conn.commit()
    conn.close()

    return jsonify({"message": "Return Date Updated ✅"})

# ================= UPDATE MOBILE =================
@app.route("/updateMobile/<int:id>", methods=["POST"])
def update_mobile(id):
    data = request.json
    mobile = data.get("mobile")

    conn = connect_db()
    c = conn.cursor()
    c.execute("UPDATE borrow SET mobile=? WHERE id=?", (mobile, id))
    conn.commit()
    conn.close()

    return jsonify({"message": "Mobile Updated ✅"})

# ================= HOME =================
@app.route("/")
def home():
    return "Server Running ✅"

# ================= RUN =================
if __name__ == "__main__":
    app.run(debug=True)