# SentriCam NVR Netlify Lab

A controlled cybersecurity workshop website that simulates a CCTV/NVR login portal with weak credentials.

## Lab credentials

- Username: `admin`
- Password: `camera123`

## Deployment on Netlify

1. Push this whole folder to a GitHub repository.
2. In Netlify, choose **Add new site -> Import an existing project**.
3. Connect the GitHub repository.
4. Netlify should read `netlify.toml` automatically.
5. Build command can stay empty.
6. Publish directory is `public`.
7. Functions directory is `netlify/functions`.
8. Deploy.

## API endpoint for Burp Intruder

After deployment, the login request goes to:

```text
POST /api/login
```

Example JSON request:

```json
{
  "username": "admin",
  "password": "camera123"
}
```

Wrong password returns HTTP `401`.
Correct password returns HTTP `200` and sets a demo session cookie.

## Workshop wordlist

Use `workshop/passwords.txt` for the short dictionary attack list.

Keep testing inside this controlled lab only.
