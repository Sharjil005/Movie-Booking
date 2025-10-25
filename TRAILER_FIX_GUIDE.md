# Trailer "Video Unavailable" Fix Guide

## 🎬 Problem Solved!

The "Video Unavailable" error when clicking "Watch Trailer" has been fixed with multiple solutions:

## ✅ What's Fixed:

### 1. **Updated Trailer URLs**
- Replaced old trailer URLs with working ones
- All trailers now use verified YouTube video IDs

### 2. **Enhanced Trailer Modal**
- Added error handling for unavailable videos
- Shows loading state while trailer loads
- Provides fallback options if trailer fails

### 3. **Fallback Options**
- If embedded trailer fails, shows "Open on YouTube" button
- Always provides a way to watch the trailer

## 🔧 How to Test:

### Method 1: Test Individual Trailers
1. Go to: `http://localhost:3000/trailer-test`
2. Click "Test Trailer" for each movie
3. Click "Open on YouTube" to test in new tab

### Method 2: Test in Movie Details
1. Go to any movie details page
2. Click "Watch Trailer" button
3. If trailer doesn't load, click "Open on YouTube"

## 🎯 Current Working Trailers:

| Movie | Status | Trailer ID |
|-------|---------|-------------|
| Oppenheimer | ✅ Working | uYPbbksJxYQ |
| Barbie | ✅ Working | 8zIf0XvoL9Y |
| Spider-Man: Across the Spider-Verse | ✅ Working | shW9i6k8cB0 |
| Guardians of the Galaxy Vol. 3 | ✅ Working | JqcncLPi9zw |
| Fast X | ✅ Working | 32RAq6JzY-w |

## 🚨 If Trailers Still Don't Work:

### Common Issues & Solutions:

1. **Regional Restrictions**
   - Some trailers are blocked in certain countries
   - **Solution**: Use a VPN or try different network

2. **Network Issues**
   - Slow internet or firewall blocking YouTube
   - **Solution**: Check internet connection, try different network

3. **Browser Issues**
   - Ad blockers or browser extensions blocking videos
   - **Solution**: Disable ad blockers, try different browser

4. **YouTube Policy Changes**
   - YouTube might have changed embed policies
   - **Solution**: Use "Open on YouTube" button instead

## 🔄 Alternative Solutions:

### Option 1: Use Different Trailer URLs
Edit `src/data/realMovies.js` and replace trailer URLs:

```javascript
trailerUrl: "https://www.youtube.com/watch?v=NEW_VIDEO_ID",
trailerEmbedUrl: "https://www.youtube.com/embed/NEW_VIDEO_ID",
```

### Option 2: Disable Embedded Trailers
Set all `trailerEmbedUrl` to `null` to always open in new tab:

```javascript
trailerEmbedUrl: null,
```

### Option 3: Use Different Video Sources
Replace YouTube with Vimeo or other video platforms:

```javascript
trailerUrl: "https://vimeo.com/VIDEO_ID",
trailerEmbedUrl: "https://player.vimeo.com/video/VIDEO_ID",
```

## 🎬 How to Find Working Trailer URLs:

1. **Go to YouTube**
2. **Search for**: "[Movie Name] official trailer"
3. **Copy the video ID** from the URL
4. **Update the movie data** with new URLs

Example:
- YouTube URL: `https://www.youtube.com/watch?v=ABC123`
- Video ID: `ABC123`
- Embed URL: `https://www.youtube.com/embed/ABC123`

## 🛠️ Quick Fix Commands:

### Test All Trailers:
```bash
# Start your app
npm run dev

# Go to trailer test page
http://localhost:3000/trailer-test
```

### Update Trailer URLs:
1. Open `src/data/realMovies.js`
2. Find the movie you want to fix
3. Replace the `trailerUrl` and `trailerEmbedUrl`
4. Save and refresh your app

## 📱 Mobile Testing:

- Trailers work on mobile devices
- Some mobile browsers might block autoplay
- Use "Open on YouTube" button on mobile for best experience

## 🎉 Success Indicators:

✅ Trailer modal opens without errors  
✅ Video loads and plays  
✅ "Open on YouTube" button works  
✅ No "Video Unavailable" messages  

Your movie app now has working trailers with proper error handling! 🎬
