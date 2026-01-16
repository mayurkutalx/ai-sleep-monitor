from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route("/")
def home():
    return "AI Sleep Monitoring Website is LIVE"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    sleep_hours = data.get("sleep_hours", 0)
    movement = data.get("movement", 0)

    if sleep_hours >= 7 and movement < 5:
        result = "Good Sleep"
    else:
        result = "Poor Sleep"

    return jsonify({"sleep_quality": result})

if __name__ == "__main__":
    app.run(debug=True)
