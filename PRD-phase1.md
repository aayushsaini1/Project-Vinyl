# Product Requirements Document (PRD): YT Music Custom Interface (POC)

**Project Goal:** Build a functional proof-of-concept (POC) that allows a user to authenticate with their Google account, browse their YouTube Music playlists, and control playback via a custom UI.

## 1. Technical Stack

- **Framework:** Next.js (Recommended for easier OAuth handling via NextAuth.js).
- **Styling:** Tailwind CSS (For rapid UI prototyping).
- **APIs:** \* **YouTube Data API v3:** For search and playlist fetching.
  - **YouTube IFrame Player API:** For music playback/control.
  - **Google OAuth 2.0:** For user authentication.

## 2. Core Features (POC Scope)

| Feature                | Description                                                                   |
| :--------------------- | :---------------------------------------------------------------------------- |
| **Google Sign-In**     | Secure login using OAuth 2.0 with `youtube.readonly` and `youtube` scopes.    |
| **Playlist Fetch**     | Retrieve and display a list of the user’s "My Playlists" from YouTube Music.  |
| **Song Search**        | A search bar to query the YouTube database for tracks/videos.                 |
| **Mini-Player**        | A custom control bar with **Play/Pause**, **Next**, and **Previous** buttons. |
| **IFrame Integration** | A hidden or styled YouTube IFrame to handle the actual audio stream.          |

## 3. User Flow

1. **Auth:** User clicks "Connect YouTube" -> Redirect to Google Login -> Return to App with Access Token.
2. **Browse:** App fetches `playlists.list` (mine) and displays them in a sidebar/grid.
3. **Search:** User types a song name -> App calls `search.list` -> Displays results.
4. **Play:** User clicks a song -> Video ID is passed to the YouTube IFrame API -> Music starts.
5. **Control:** Custom UI buttons trigger `player.playVideo()`, `player.pauseVideo()`, etc.

## 4. Technical Constraints (POC)

- **Audio-Only:** YouTube's API requires a video player to be present. For the POC, we will hide the video player or keep it small to focus on the "Music" feel.
- **Data Scopes:** Ensure you enable the YouTube Data API v3 in your Google Cloud Console.
