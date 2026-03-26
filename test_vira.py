import requests
import time
start = time.time()
try:
    res = requests.post("http://localhost:8000/api/vira/chat", json={"message": "Hello Vira", "vin": "VIN001MAHXUV700A"}, timeout=60)
    print("Status:", res.status_code)
    print("Body:", res.text)
except Exception as e:
    print("Error:", e)
print("Time taken:", time.time() - start)
