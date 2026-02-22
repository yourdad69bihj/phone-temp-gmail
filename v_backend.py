from flask import Flask, jsonify, request
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app) # Allow your phone to talk to the PC

@app.route("/vpn-toggle", methods=['POST'])
def vpn_toggle():
    data = request.json
    action = data.get('action')
    location = data.get('location')
    
    if action == "connect":
        # Launch OpenVPN command for that country
        os.system(f'start /b "" "C:\\Program Files\\OpenVPN\\bin\\openvpn.exe" --config configs/{location}.ovpn')
        return jsonify({"status": "connected"})
    else:
        os.system("taskkill /f /im openvpn.exe")
        return jsonify({"status": "disconnected"})

if __name__ == "__main__":
    # host='0.0.0.0' allows your phone to connect via your WiFi IP
    app.run(host='0.0.0.0', port=5000)