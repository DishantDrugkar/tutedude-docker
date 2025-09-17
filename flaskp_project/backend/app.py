from flask import Flask, request, jsonify
from datetime import datetime

app = Flask(__name__)

@app.route('/')
def home():
    return "Flask backend running."

@app.route('/submit', methods=['POST'])
def submit():
    if request.is_json:
        data = request.get_json()
    else:
        data = request.form.to_dict()

    data['received_at'] = datetime.utcnow().isoformat() + 'Z'
    print("Received data:", data)
    return jsonify({"status": "success", "received": data}), 200

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000)
