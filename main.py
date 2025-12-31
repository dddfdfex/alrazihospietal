import json
import os
import sys

def load_metadata():
    """Loads metadata from json file, compatible with PyInstaller."""
    try:
        if getattr(sys, 'frozen', False):
            # If the application is run as a bundle, the PyInstaller bootloader
            # extends the sys module by a flag frozen=True and sets the app 
            # path into variable _MEIPASS'.
            application_path = sys._MEIPASS
        else:
            application_path = os.path.dirname(os.path.abspath(__file__))

        metadata_path = os.path.join(application_path, 'metadata.json')
        
        with open(metadata_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        print(f"Error loading metadata: {e}")
        return {}

if __name__ == "__main__":
    data = load_metadata()
    print("--------------------------------------------------")
    print(f"النظام: {data.get('name', 'Unknown')}")
    print(f"الوصف: {data.get('description', 'No description')}")
    print("--------------------------------------------------")
    input("اضغط Enter للخروج...")