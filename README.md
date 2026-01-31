# AI Sleep Monitor - Complete Application

Full-stack AI Sleep Quality Monitoring application with Flask backend and React/HTML frontend.

## Features

- **Sleep Quality Analysis**: AI-powered prediction based on sleep hours and movement
- **Real-time Web Interface**: Beautiful responsive UI
- **Mobile Support**: Android app integration
- **Cross-Platform**: Works on web and mobile devices
- **Production Ready**: Deployed with Netlify + Render

---

## Quick Start (Local Development)

### Prerequisites
- Python 3.8+
- Virtual Environment (venv)

### Installation

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/ai-sleep-monitor.git
cd ai-sleep-monitor

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.\.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requrment.txt

# Run Flask server
python app.py
```

Server runs on `http://localhost:5000`

Open `index.html` in browser to use the web interface.

---

## Deployment

### Option 1: Deploy to Netlify (Frontend)

1. Push code to GitHub
2. Go to https://netlify.com
3. Connect GitHub repository
4. Deploy!

**Your link**: `https://your-app.netlify.app`

### Option 2: Deploy to Render (Backend)

1. Go to https://render.com
2. Create new Web Service
3. Connect GitHub repository
4. Settings:
   - Runtime: Python
   - Build command: `pip install -r requrment.txt`
   - Start command: `python app.py`

**Your link**: `https://your-backend.onrender.com`

### Step 3: Connect Frontend & Backend

Edit `index.html` line 10:
```javascript
const BACKEND_URL = 'https://your-backend.onrender.com';
```

Re-deploy to Netlify.

---

## Android App

See [android_app/README.md](android_app/README.md) for Android development setup.

---

## API Documentation

### POST `/predict`
Predict sleep quality based on metrics.

**Request:**
```json
{
  "sleep_hours": 8,
  "movement": 2
}
```

**Response:**
```json
{
  "sleep_quality": "Good Sleep"
}
```

**Logic:**
- **Good Sleep**: sleep_hours >= 7 AND movement < 5
- **Poor Sleep**: Otherwise

---

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Python Flask
- **Mobile**: Kotlin (Android)
- **Deployment**: Netlify (Frontend), Render (Backend)
- **Database**: N/A (Stateless API)

---

## Project Structure

```
ai_sleep_backend/
├── app.py                    # Flask backend
├── index.html               # Web frontend
├── requrment.txt            # Python dependencies
├── Procfile                 # Deployment config
├── netlify.toml             # Netlify config
├── .gitignore              # Git ignore rules
├── DEPLOYMENT.md           # Deployment guide
├── android_app/            # Android app code
│   ├── MainActivity.kt
│   ├── ApiService.kt
│   ├── SleepViewModel.kt
│   └── ...
└── README.md               # This file
```

---

## Live Links (After Deployment)

- **Frontend**: https://your-app.netlify.app
- **Backend API**: https://your-backend.onrender.com
- **API Predict**: https://your-backend.onrender.com/predict

---

## Troubleshooting

### Server Not Running
```bash
# Check Python installation
python --version

# Check Flask installation
pip list | grep flask

# Try running server
python app.py
```

### CORS Errors
Make sure `flask-cors` is installed:
```bash
pip install flask-cors
```

### Port Already in Use
Flask uses port 5000. If it's in use, modify `app.py`:
```python
if __name__ == "__main__":
    app.run(debug=True, port=5001)  # Use port 5001 instead
```

---

## License

MIT License - Feel free to use this project!

---

## Author

Created: January 2026

---

**Happy sleep monitoring!**
