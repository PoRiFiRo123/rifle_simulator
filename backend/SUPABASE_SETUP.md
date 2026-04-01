# Supabase Setup Guide

## Step 1: Get Your Supabase Credentials

1. Go to [https://supabase.com](https://supabase.com) and sign in
2. Select your project (or create a new one)
3. Click on **Settings** (gear icon in sidebar)
4. Go to **API** section
5. You'll see:
   - **Project URL** - Copy this for `SUPABASE_URL`
   - **Project API keys**:
     - `anon` `public` - Copy this for `SUPABASE_ANON_KEY`
     - `service_role` `secret` - Copy this for `SUPABASE_SERVICE_KEY` ⚠️ Keep this secret!

## Step 2: Create Storage Bucket

1. In Supabase dashboard, click **Storage** in the sidebar
2. Click **New bucket**
3. Name it: `target-images`
4. Make it **Public** (toggle the switch)
5. Click **Create bucket**

## Step 3: Configure Backend

Edit the `backend/.env` file and paste your credentials:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_KEY=your_service_role_key_here
STORAGE_BUCKET=target-images
PORT=8080
RUST_LOG=info
```

## Step 4: Build and Run

```bash
cd backend
cargo run --release
```

The backend will start on `http://localhost:8080`

## Step 5: Test

1. Open your browser to `http://localhost:8081/upload`
2. Upload a target image with a red laser dot
3. The image will be analyzed and stored in Supabase!

## Verify in Supabase

- Go to **Storage** → **target-images** bucket
- You should see uploaded images there
- Click on an image to get its public URL
