# Strike Point Trainer - Backend

Rust backend API for analyzing laser strike points on target images using Supabase Storage.

## Features

- 🎯 **Laser Detection**: Detects red laser dots on target images
- 📊 **Score Calculation**: 10-ring scoring system based on distance from center
- ☁️ **Supabase Storage**: Persistent image storage with public URLs
- 🚀 **Fast & Efficient**: Built with Rust and Actix-web
- 🔄 **CORS Enabled**: Ready for frontend integration

## Prerequisites

- Rust 1.70+ ([Install Rust](https://rustup.rs/))
- Supabase account ([Sign up](https://supabase.com/))

## Setup

### 1. Create Supabase Storage Bucket

1. Go to your Supabase project dashboard
2. Navigate to **Storage** → **Create a new bucket**
3. Name it `target-images`
4. Set it to **Public** bucket
5. Save the bucket

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_KEY=your_service_role_key_here
STORAGE_BUCKET=target-images
PORT=8080
RUST_LOG=info
```

**Where to find your keys:**
- Go to **Project Settings** → **API**
- Copy the **Project URL** for `SUPABASE_URL`
- Copy the **anon public** key for `SUPABASE_ANON_KEY`
- Copy the **service_role** key for `SUPABASE_SERVICE_KEY` (keep this secret!)

### 3. Build and Run

```bash
# Build the project
cargo build --release

# Run the server
cargo run --release
```

The server will start on `http://localhost:8080`

## API Endpoints

### Health Check
```
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "version": "0.1.0"
}
```

### Upload and Analyze
```
POST /api/upload
Content-Type: multipart/form-data
```

**Request:**
- `file`: Image file (PNG, JPG, etc.)

**Response:**
```json
{
  "success": true,
  "message": "Laser detected! Score: 8",
  "data": {
    "detected": true,
    "position": {
      "x": 512,
      "y": 384
    },
    "score": 8,
    "max_red_intensity": 245,
    "image_url": "https://your-project.supabase.co/storage/v1/object/public/target-images/uuid.png",
    "image_id": "uuid"
  }
}
```

## Development

```bash
# Run in development mode with auto-reload
cargo watch -x run

# Run tests
cargo test

# Check code
cargo check
```

## How It Works

1. **Upload**: Client sends image via multipart form data
2. **Analysis**: Server detects red laser using pixel analysis (r > 200 && r > 2*g && r > 2*b)
3. **Scoring**: Calculates score (1-10) based on distance from center
4. **Storage**: Uploads image to Supabase Storage
5. **Response**: Returns analysis results with public image URL

## Troubleshooting

### "Failed to initialize Supabase Storage"
- Check that your `.env` file exists and has correct values
- Verify your Supabase URL and keys are correct

### "Supabase upload failed"
- Ensure the `target-images` bucket exists
- Verify the bucket is set to **Public**
- Check your service role key has storage permissions

### CORS errors
- The backend allows all origins by default
- For production, update CORS settings in `main.rs`

## License

MIT
