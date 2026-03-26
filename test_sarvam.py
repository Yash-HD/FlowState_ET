import requests
import json
import time

print("Testing VIRA endpoint with Sarvam AI API...")
start = time.time()
try:
    res = requests.post("http://localhost:8000/api/vira/chat", json={"message": "What is wrong with my car?", "vin": "VIN001MAHXUV700A"}, timeout=60)
    print("Status:", res.status_code)
    
    data = res.json()
    if data.get("audio_base64"):
        print(f"✅ Success! Received base64 audio string of length: {len(data['audio_base64'])}")
        # Remove the massive base64 string before printing the rest of the payload so we don't spam terminal
        data["audio_base64"] = "<hidden base64 audio buffer>"
    else:
        print("❌ Failed: No audio_base64 string received in payload. Ensure SARVAM_API_KEY is correct.")
        
    print("Body:", json.dumps(data, indent=2))
except Exception as e:
    print("Error:", e)

print(f"Time taken: {time.time() - start} seconds")
