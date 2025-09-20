#!/usr/bin/env node

const readline = require('readline');

class PomodoroTimer {
    constructor(duration = 25) {
        this.duration = duration * 60; // Convert to seconds
        this.remaining = this.duration;
        this.isRunning = false;
        this.interval = null;
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    start() {
        console.log(`🍅 Starting ${this.duration/60}-minute Pomodoro session...`);
        console.log(`⏰ Focus time! Current: ${this.formatTime(this.remaining)}`);
        
        this.isRunning = true;
        this.interval = setInterval(() => {
            this.remaining--;
            
            // Show progress every 5 minutes
            if (this.remaining % 300 === 0 && this.remaining > 0) {
                console.log(`⏰ ${this.formatTime(this.remaining)} remaining - Stay focused!`);
            }
            
            // 5-minute warning
            if (this.remaining === 300) {
                console.log(`🔔 5 minutes left - Final sprint!`);
            }
            
            // 1-minute warning
            if (this.remaining === 60) {
                console.log(`🔔 1 minute left - Almost there!`);
            }
            
            if (this.remaining <= 0) {
                this.complete();
            }
        }, 1000);
    }

    complete() {
        clearInterval(this.interval);
        this.isRunning = false;
        
        console.log(`\n🎉 Pomodoro complete! Great focus session.`);
        console.log(`😌 Time for a 5-minute break. Step away from the screen!`);
        console.log(`💧 Suggestions: Stretch, hydrate, take deep breaths`);
        console.log(`\n📝 How did this session go? Any insights or confusion points?`);
        
        // Optional: Start break timer
        this.startBreak();
    }

    startBreak() {
        console.log(`\n⏱️  Starting 5-minute break timer...`);
        let breakTime = 300; // 5 minutes
        
        const breakInterval = setInterval(() => {
            breakTime--;
            
            if (breakTime === 60) {
                console.log(`🔔 1 minute left in break - wrap up!`);
            }
            
            if (breakTime <= 0) {
                clearInterval(breakInterval);
                console.log(`\n✨ Break time over! Ready for your next session?`);
                console.log(`🎯 Use /study-session to continue or /tutor-bridge for deep exploration`);
                process.exit(0);
            }
        }, 1000);
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.isRunning = false;
            console.log(`\n⏸️  Session paused at ${this.formatTime(this.remaining)}`);
        }
    }
}

// Handle command line arguments
const args = process.argv.slice(2);
const duration = args[0] ? parseInt(args[0]) : 25;

const timer = new PomodoroTimer(duration);

// Handle Ctrl+C gracefully
process.on('SIGINT', () => {
    timer.stop();
    console.log(`\n👋 Session ended. Total time: ${timer.formatTime(timer.duration - timer.remaining)}`);
    process.exit(0);
});

// Start the timer
timer.start();