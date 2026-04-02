import requests
import json
import base64
import os

def generate_image_with_key(api_key, prompt, output_path):
    # Google AI Studio (Gemini) API Endpoint for Image Generation (if available for the key)
    # Note: Using Vertex AI API endpoint approach as a primary target
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"
    
    # Actually, Gemini API traditionally doesn't generate images directly via 'generateContent'.
    # Imagen 3 API has a specific endpoint. Let's try the common REST pattern.
    
    print(f"[*] Prompt: {prompt}")
    print(f"[*] Calling API with provided key...")
    
    # Placeholder for testing connectivity first
    payload = {
        "contents": [{"parts": [{"text": "Hello, can you hear me?"}]}]
    }
    
    try:
        response = requests.post(url, json=payload)
        if response.status_code == 200:
            print("[+] API Key is working for Gemini API!")
            # If it works, we can try to find the exact Imagen endpoint if enabled for this key.
            return True
        else:
            print(f"[-] API Call failed: {response.status_code}")
            print(response.text)
            return False
    except Exception as e:
        print(f"[-] Error: {e}")
        return False

# Test Run
API_KEY = os.getenv("GOOGLE_API_KEY", "YOUR_API_KEY_HERE")
generate_image_with_key(API_KEY, "Test", "test.png")
