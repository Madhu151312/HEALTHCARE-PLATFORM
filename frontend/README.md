# MediCare web app

Static, responsive frontend for the MediCare API. Open `index.html` with a local web server or build with Docker:

```powershell
docker build -t medicare-web ./frontend
docker run --rm -p 3000:80 medicare-web
```

The app assumes the API is available at `http://localhost:8080`. Use **API settings** in the sidebar to point it elsewhere.
