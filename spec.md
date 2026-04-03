# Basketball Score Tracker

## Current State
New project with no existing application logic.

## Requested Changes (Diff)

### Add
- Basketball scoreboard with two teams (Home and Away)
- Score tracking with +1, +2, +3 point buttons per team
- Undo/reset functionality
- Game timer (start/stop/reset)
- Game history log showing each scoring event
- Ability to set custom team names
- Game summary (final score, total points by type)

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: store games with scores, team names, and event log. Support creating a new game, logging scoring events, and retrieving game history.
2. Frontend: scoreboard UI with two panels (Home vs Away), point buttons (+1, +2, +3), undo last event, reset game, live timer, event log/history feed, team name editor.
