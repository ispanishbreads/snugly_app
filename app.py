import json
import os
from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

# --- DATABASE FUNCTIONS ---
def load_data(filename):
    if os.path.exists(filename):
        with open(filename, "r") as f:
            try:
                return json.load(f)
            except json.JSONDecodeError:
                return {}
    return {}

def save_data(data, filename):
    with open(filename, "w") as f:
        json.dump(data, f, indent=4)

# Initialize database
DB_FILE = "data.json"
db = load_data(DB_FILE)

# Make sure the database has users and orders
if "users" not in db:
    db = {"users": [], "orders": []}
    save_data(db, DB_FILE)

# --- ROUTES ---
@app.route("/")
def home(): return render_template("home.html")

@app.route("/shopall")
def shopall(): return render_template("shopall.html")

@app.route("/legal")
def legal(): return render_template("legal.html")

@app.route("/animalproduct")
def animalproduct(): return render_template("animalproduct.html")

@app.route("/lcproduct")
def lcproduct(): return render_template("lcproduct.html")

@app.route("/info")
def info(): return render_template("info.html")

@app.route("/discover")
def discover(): return render_template("discover.html")

@app.route("/animals")
def animals(): return render_template("animals.html")

@app.route("/littlecharacters")
def littlecharacters(): return render_template("littlecharacters.html")


# --- ACCOUNT & DATABASE ROUTES ---
@app.route("/account", methods=["GET", "POST"])
def account():
    if request.method == "POST":
        # Get data from the HTML form
        new_user = {
            "first": request.form.get("first"),
            "last": request.form.get("last"),
            "email": request.form.get("email"),
            "password": request.form.get("pass") # Remember to hash this in a real app!
        }
        
        # Save to database
        db = load_data(DB_FILE)
        db["users"].append(new_user)
        save_data(db, DB_FILE)
        
        return redirect(url_for('account'))

    return render_template("account.html")

@app.route("/checkout", methods=["GET", "POST"])
def checkout():
    if request.method == "POST":
        # Get data from the HTML form
        new_order = {
            "name": request.form.get("cName"),
            "email": request.form.get("cEmail"),
            "address": request.form.get("cStreet"),
            "payment": request.form.get("pm")
        }
        
        # Save to database
        db = load_data(DB_FILE)
        db["orders"].append(new_order)
        save_data(db, DB_FILE)
        
        return redirect(url_for('home'))

    return render_template("checkout.html")
@app.route("/api/register", methods=["POST"])
def api_register():
    data = request.get_json()
    
    db = load_data(DB_FILE)
    
    # Check if email already exists
    if any(u['email'] == data.get('email') for u in db.get("users", [])):
        return {"error": "Email already registered"}, 400
        
    new_user = {
        "first": data.get("first"),
        "last": data.get("last"),
        "email": data.get("email"),
        "password": data.get("pass") 
    }
    
    db["users"].append(new_user)
    save_data(db, DB_FILE)
    
    return {"success": True, "message": "User saved!"}

@app.route("/api/order", methods=["POST"])
def api_order():
    data = request.get_json()
    
    db = load_data(DB_FILE)
    new_order = {
        "id": data.get("id"),
        "name": data.get("name"),
        "email": data.get("email"),
        "address": data.get("address"),
        "items": data.get("items"),
        "total": data.get("total")
    }
    
    db["orders"].append(new_order)
    save_data(db, DB_FILE)
    
    return {"success": True, "message": "Order saved!"}

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)