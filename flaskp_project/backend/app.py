from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/process', methods=['GET', 'POST'])
def process_data():
    if request.method == "POST":
        data = request.get_json(force=True) or {}
        name = data.get('name', 'Guest')
        return jsonify({"message": f"Hello {name}, your data has been processed by Flask backend!"})
    else:
        # Browser GET request ke liye
        return jsonify({"message": "Send a POST request with JSON data"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)