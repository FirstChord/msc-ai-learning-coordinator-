# Study Session Coordinator

Execute a focused study session with Pomodoro timing and progress tracking.

## Parameters
- `subject` (optional): linear-algebra, python, ai-theory, or general
- `duration` (optional): session length in minutes (default: 25)

## Session Protocol

1. **Pre-Session Setup**
   - Check current progress for the specified subject
   - Ask Socratic question to activate prior knowledge
   - Set clear session objective

2. **Timer Management**
   - Start Pomodoro timer for specified duration
   - Provide focus reminders at intervals
   - Signal when break time arrives

3. **Progress Tracking**
   - Update completion status in `data/progress.json`
   - Log session notes and insights
   - Identify concepts that need reinforcement

4. **Post-Session Review**
   - Ask about key insights or confusion points
   - Suggest next logical learning step
   - Offer ChatGPT handoff for deeper exploration

## Usage Examples
- `/study-session` - General 25-minute session
- `/study-session linear-algebra` - Focus on current LA video
- `/study-session python 50` - Extended Python coding session

## Integration
Coordinates with other commands and updates shared progress state.