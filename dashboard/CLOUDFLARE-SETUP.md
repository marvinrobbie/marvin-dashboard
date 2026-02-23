# Cloudflare Tunnel Configuration for Marvin Dashboard

## Step 1: Install cloudflared
brew install cloudflared

## Step 2: Authenticate (opens browser)
cloudflared tunnel login

## Step 3: Create tunnel (save the tunnel-id output)
cloudflared tunnel create marvin-laptop

## Step 4: Create this config file at ~/.cloudflared/config.yml
tunnel: YOUR-TUNNEL-ID-HERE
credentials-file: /home/marvin/.cloudflared/YOUR-TUNNEL-ID-HERE.json

ingress:
  - hostname: dashboard.h-leadership.io
    service: http://localhost:3000
    originRequest:
      noTLSVerify: true
  - service: http_status:404

## Step 5: Add DNS record
cloudflared tunnel route dns marvin-laptop dashboard.h-leadership.io

## Step 6: Start tunnel (keep running)
cloudflared tunnel run marvin-laptop

## Optional: Run as service (macOS)
cloudflared service install
sudo cloudflared service start
