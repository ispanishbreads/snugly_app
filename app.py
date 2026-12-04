from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/shopall")
def shopall():
    return render_template("shopall.html")

@app.route("/account")
def account():
    return render_template("account.html")

@app.route("/legal")
def legal():
    return render_template("legal.html")

@app.route("/animalproduct")
def animalproduct():
    return render_template("animalproduct.html")

@app.route("/lcproduct")
def lcproduct():
    return render_template("lcproduct.html")

@app.route("/info")
def info():
    return render_template("info.html")

@app.route("/checkout")
def checkout():
    return render_template("checkout.html")

@app.route("/discover")
def discover():
    return render_template("discover.html")

# --- THESE TWO ARE IN YOUR FILE LIST, SO WE KEEP THEM ---
@app.route("/animals")
def animals():
    return render_template("animals.html")

@app.route("/littlecharacters")
def littlecharacters():
    return render_template("littlecharacters.html")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)