# MSc AI Learning Coordinator System

A comprehensive Claude Code-powered learning management system designed for MSc AI and Applications coursework, featuring intelligent progress tracking, Socratic questioning, and automated study session coordination.

## 🎯 System Overview

This Learning Coordinator orchestrates your MSc AI journey by:
- **Tracking progress** across multiple learning sources (3Blue1Brown, Udemy, textbooks)
- **Coordinating study sessions** with Pomodoro timers and break management
- **Providing Socratic questioning** to activate prior knowledge and deepen understanding
- **Bridging to ChatGPT** for deep exploration of concepts
- **Maintaining memory** of insights, confusion points, and connections across sessions
- **Aligning self-study** with MSc module requirements and deadlines

## 📚 Learning Subjects Tracked

### Mathematics Foundation
- **Linear Algebra**: 3Blue1Brown series (15 videos) → Quantitative Methods for AI
- **Calculus**: 3Blue1Brown Essence of Calculus (12 videos) → Optimization & ML foundations

### Programming Skills  
- **Python**: 100 Days of Code (Udemy) → Big Data Technologies & ML for Data Analytics

### AI Theory
- **AI: A Modern Approach** (Russell & Norvig) → AI for Autonomous Systems

## 🗂️ File Structure

```
msc-ai-learning/
├── README.md                    # This file
├── PROTOCOLS.md                 # Usage protocols and workflows
├── CLAUDE.md                    # Memory system with MSc schedule & preferences
├── .claude/
│   └── commands/
│       ├── learn-morning.md     # Morning learning routine
│       ├── study-session.md     # Focused study sessions  
│       ├── session-complete.md  # Post-session feedback capture
│       ├── tutor-bridge.md      # ChatGPT handoff preparation
│       └── progress-check.md    # Current status across all subjects
├── data/
│   ├── progress.json           # Real-time learning progress tracking
│   └── session-logs.json       # Session insights and learning patterns
└── scripts/
    └── pomodoro-timer.js       # 25-minute focus timer with breaks
```

## 🚀 Quick Start

1. **Navigate to workspace:**
   ```bash
   cd ~/msc-ai-learning
   claude
   ```

2. **Start morning learning routine:**
   ```bash
   /learn-morning
   ```

3. **Run focused study session:**
   ```bash
   /study-session [subject] [duration]
   ```

4. **Capture session insights:**
   ```bash
   /session-complete  
   ```

5. **Check overall progress:**
   ```bash
   /progress-check
   ```

## 🧠 Memory System

### Three Memory Layers
1. **CLAUDE.md** - Long-term context (MSc schedule, learning preferences, module connections)
2. **progress.json** - Dynamic state (current video/chapter/day, completion tracking)  
3. **session-logs.json** - Learning insights (concepts mastered, review needed, patterns)

### Memory Flow
- **Pre-session**: Recalls yesterday's insights and confusion points
- **During session**: Tracks current progress and focus areas
- **Post-session**: Captures new learning and updates memory for tomorrow

## 📅 MSc AI Schedule Integration

### Semester 1 (Sept 2024 - Dec 2024)
- Legal, Ethical & Professional Issues (10 Credits)
- **Quantitative Methods for AI** (10 Credits) ← Linear Algebra + Calculus
- **Big Data Technologies** (20 Credits) ← Python 100 Days
- **AI for Autonomous Systems** (20 Credits) ← AI: A Modern Approach

### Semester 2 (Jan 2025 - May 2025)  
- **Deep Learning & Neural Nets** (20 Credits) ← Linear Algebra foundation
- AI for Finance (20 Credits) ← Mathematical foundations
- **Machine Learning for Data Analytics** (20 Credits) ← Python + Math combined

## 🎛️ Available Commands

| Command | Purpose |
|---------|---------|
| `/learn-morning` | Complete morning routine with progress review, Socratic questions, and session planning |
| `/study-session [subject] [duration]` | Start focused Pomodoro session with automatic tracking |
| `/session-complete` | Capture learning insights and update memory system |
| `/tutor-bridge` | Prepare context for ChatGPT Socratic exploration |
| `/progress-check` | View current status across all subjects and next recommendations |

## 🔄 Typical Workflow

1. **Morning Preparation**
   - `/learn-morning` provides personalized plan
   - Socratic pre-questions activate prior knowledge
   - Clear session objectives set

2. **Focused Study**  
   - 25-minute Pomodoro with automatic timer
   - Progress tracking during session
   - Break reminders and suggestions

3. **Session Completion**
   - Capture insights, confusion points, connections
   - Update progress and memory system
   - Plan next session based on learning

4. **Deep Exploration** (Optional)
   - `/tutor-bridge` for ChatGPT Socratic questioning
   - Connect theory to real-world applications
   - Explore concepts beyond course material

## 📊 Progress Tracking

### Automatic Updates
- Video/chapter completion status
- Learning insights and confusion points  
- Connections to MSc coursework
- Session frequency and patterns

### Manual Updates
- Update current progress: Edit `data/progress.json`
- Add learning notes: Use `/session-complete`
- Modify preferences: Edit `CLAUDE.md`

## 🔧 Customization

### Adding New Subjects
1. Add entry to `data/progress.json` subjects section
2. Include MSc module connections
3. Define progress tracking structure

### Modifying Session Length
- Edit `sessionLength` in `data/progress.json`
- Adjust Pomodoro timer: `node scripts/pomodoro-timer.js [minutes]`

### Custom Commands
- Add new `.md` files to `.claude/commands/`
- Follow existing command structure and protocols

## 🎓 Integration with MSc Program

This system strategically aligns self-study with MSc requirements:
- **Linear Algebra mastery** provides advantage in Quantitative Methods and Deep Learning
- **Python acceleration** prepares for Big Data Technologies and ML modules  
- **AI theory foundation** supports Autonomous Systems coursework
- **Study habits** prepare for intensive postgraduate schedule

## 🔄 For Future Claude Code Sessions

When starting new Claude Code sessions in this workspace:
1. System automatically loads `CLAUDE.md` context
2. Progress state preserved in `data/` files
3. All custom commands immediately available
4. Learning continuity maintained across sessions

## 📝 Notes for New Claude Code Instances

- **Current Progress**: Check `data/progress.json` for real-time status
- **Learning Patterns**: Review `data/session-logs.json` for insights
- **Preferences**: All settings in `CLAUDE.md` memory file
- **Next Session**: Use `/learn-morning` to get current recommendations

---

**System Status**: ✅ Active and ready for MSc AI learning coordination
**Last Updated**: September 2024
**Next Milestone**: Semester 1 begins September 23, 2024