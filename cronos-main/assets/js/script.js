/**
 * Clock App
 * A simple clock app built with Alpine.js and Tailwind CSS
 * Author: Hasin Hayder
 * URL: https://github.com/hasinhayder/
 * License: MIT
 * Version: 1.3.1
 */

function clockApp() {
    return {
        currentTime: '00:00:00',
        showSeconds: true,
        use24Hour: true,
        showQuote: true,
        currentTheme: 'dark',
        mainClockTimezone: 'Europe/Dublin',
        mainClockName: 'Ireland',
        locations: [
            { name: 'Bangladesh', timezone: 'Asia/Dhaka', time: 0 },
            { name: 'India', timezone: 'Asia/Kolkata', time: 0 },
            { name: 'South Africa', timezone: 'Africa/Johannesburg', time: 0 },
        ],
        locationCount: 3,
        editLocationOpen: false,
        editingLocation: { name: '', timezone: '' },
        editingLocationIndex: -1,
        settingsOpen: false,
        addLocationOpen: false,
        notesOpen: false,
        websitesOpen: false,
        newLocationName: '',
        newLocationTimezone: '',
        showLoadingScreen: true,
        showParticles: true,
        showBookmarks: true,
        quotes: [
            "The only way to do great work is to love what you do - Steve Jobs",
            "Time is what we want most, but we often use it the least effectively - William Penn",
            "The two most powerful warriors are patience and time - Leo Tolstoy"
        ],
        currentQuote: '',
        notes: '',
        websites: [
            { url: 'https://github.com/hasinhayder/' },
            { url: 'https://github.com/hasinhayder/cronos' },
            { url: 'https://www.linkedin.com/in/thestoryteller/' },
            { url: 'https://www.facebook.com/hasin' },
            { url: 'https://twitter.com/hasin' },
            { url: 'https://medium.com/@hasinhayder' }
        ],
        themes: themes,
        timezones: timezones,

        // Alarm Properties
        alarmOpen: false,
        alarmTime: '',
        alarmRang: false,
        alarmAudioContext: null,
        alarmBeepTimer: null,
        lastAlarmTriggerKey: '',
        init() {
            this.loadFromLocalStorage()
            this.updateClock()
            setInterval(() => this.updateClock(), 1000)
            this.createParticles()
            this.applyTheme()
            this.updateQuote()
            setInterval(() => this.updateQuote(), 60000) // Change quote every minute

            // Check alarm every second so the selected minute is not missed.
            setInterval(() => this.checkAlarm(), 1000)

            window.setTimeout(() => {
                this.showLoadingScreen = false
            }, 2800)
        },
        updateClock() {
            const now = new Date()
            const options = {
                hour: '2-digit',
                minute: '2-digit',
                hour12: !this.use24Hour,
                timeZone: this.mainClockTimezone
            }
            if (this.showSeconds) {
                options.second = '2-digit'
            }

            this.currentTime = now.toLocaleTimeString('en-GB', options).toUpperCase()
            this.updateAllLocationTime()
        },

        updateAllLocationTime() {
            for (let i = 0; i < this.locations.length; i++) {
                this.locations[i].time = this.getLocationTime(this.locations[i].timezone)
            }
        },
        getLocationTime(timezone) {
            const now = new Date()
            const options = {
                hour: '2-digit',
                minute: '2-digit',
                hour12: !this.use24Hour,
                timeZone: timezone
            }
            return now.toLocaleTimeString('en-GB', options).toUpperCase()
        },
        applyTheme() {
            //find all .particle and apply this class name particle + this.themes[this.currentTheme].website
            const particles = document.querySelectorAll('.particle')
            particles.forEach((particle) => {
                particle.className = `particle ${this.themes[this.currentTheme].website}`
            })
        },
        createParticles() {
            const container = document.getElementById('particles-container')
            container.innerHTML = ''
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div')
                particle.className = 'particle ' + this.themes[this.currentTheme].website
                particle.style.left = `${Math.random() * 100}%`
                particle.style.top = `${Math.random() * 100}%`
                particle.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`
                particle.style.animationDelay = `${Math.random() * 2}s`
                container.appendChild(particle)
            }
        },
        saveLocation() {
            if (this.newLocationName && this.newLocationTimezone) {
                this.locations.push({ name: this.newLocationName, timezone: this.newLocationTimezone, time: this.getLocationTime(this.newLocationTimezone) })
                this.newLocationName = ''
                this.newLocationTimezone = ''
                this.addLocationOpen = false
                this.saveToLocalStorage()
            }
        },
        deleteLocation(index) {
            this.locations.splice(index, 1)
            this.saveToLocalStorage()
        },
        editLocation(index) {
            this.editingLocationIndex = index
            this.editingLocation = { ...this.locations[index] }
            this.editLocationOpen = true
        },
        saveEditedLocation() {
            if (this.editingLocation.name && this.editingLocation.timezone) {
                this.locations[this.editingLocationIndex] = { ...this.editingLocation }
                this.editLocationOpen = false
                this.saveToLocalStorage()
            }
        },
        updateQuote() {
            const randomIndex = Math.floor(Math.random() * this.quotes.length)
            this.currentQuote = this.quotes[randomIndex]
        },
        clearWebsites() {
            this.websites = [
                { url: '' },
                { url: '' },
                { url: '' },
                { url: '' },
                { url: '' },
                { url: '' }
            ]
            this.saveToLocalStorage()
            this.websitesOpen = false
        },
        saveToLocalStorage() {
            this.locations = this.locations.slice(0, this.locationCount)
            const data = {
                showSeconds: this.showSeconds,
                use24Hour: this.use24Hour,
                currentTheme: this.currentTheme,
                mainClockTimezone: this.mainClockTimezone,
                mainClockName: this.mainClockName,
                locations: this.locations,
                showParticles: this.showParticles,
                quotes: this.quotes,
                notes: this.notes,
                websites: this.websites,
                showQuote: this.showQuote,
                newLocationTimezone: this.newLocationTimezone,
                locationCount: this.locationCount,
                showBookmarks: this.showBookmarks,
                alarmTime: this.alarmTime,
            }
            localStorage.setItem('clockAppData', JSON.stringify(data))
        },
        loadFromLocalStorage() {
            const data = JSON.parse(localStorage.getItem('clockAppData'))
            if (data) {
                this.showSeconds = data.showSeconds
                this.use24Hour = data.use24Hour
                this.currentTheme = data.currentTheme
                this.mainClockTimezone = data.mainClockTimezone
                this.mainClockName = data.mainClockName
                this.locations = data.locations
                this.showParticles = data.showParticles
                this.quotes = data.quotes
                this.notes = data.notes
                this.websites = data.websites
                this.showQuote = data.showQuote,
                    this.newLocationTimezone = data.newLocationTimezone,
                    this.locationCount = data.locationCount,
                    this.showBookmarks = data.showBookmarks,
                    this.alarmTime = data.alarmTime
            }
        },
        handleKeyPress(event) {
            if (event.altKey || event.metaKey) { // Checks if the Alt (or Option) key is pressed
                if (event.code === 'KeyN') {
                    this.notesOpen = !this.notesOpen
                } else if (event.code === 'KeyS') {
                    this.settingsOpen = !this.settingsOpen
                } else if (event.code === 'KeyB') {
                    this.websitesOpen = !this.websitesOpen
                }
            }
        },

        // Alarm Methods

        setAlarm() {
            const inputValue = this.$refs?.alarmTimeInput?.value || ''
            if (inputValue) {
                this.alarmTime = inputValue
            }

            if (this.alarmTime) {
                this.clearAlarmBeep()
                this.alarmOpen = false
                this.alarmRang = false // Reset alarm rang state
                this.lastAlarmTriggerKey = ''
                this.ensureAlarmAudioContext()
                this.saveToLocalStorage()
            }
        },

        checkAlarm() {
            if (this.alarmTime && !this.alarmRang) {
                const alarmParts = this.getAlarmDateTimeParts()
                const currentAlarmTime = `${alarmParts.hour}:${alarmParts.minute}`
                const triggerKey = `${alarmParts.date}-${currentAlarmTime}`

                if (currentAlarmTime === this.alarmTime && this.lastAlarmTriggerKey !== triggerKey) {
                    this.lastAlarmTriggerKey = triggerKey
                    this.triggerAlarm()
                }
            }
        },

        triggerAlarm() {
            this.alarmRang = true
            this.startAlarmBeep()
        },

        stopAlarm() {
            this.clearAlarmBeep()
            this.alarmRang = false
        },

        getAlarmDateTimeParts() {
            const parts = new Intl.DateTimeFormat('en-CA', {
                timeZone: this.mainClockTimezone,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                hourCycle: 'h23'
            }).formatToParts(new Date())

            const getPart = (type) => parts.find((part) => part.type === type)?.value || ''

            return {
                date: `${getPart('year')}-${getPart('month')}-${getPart('day')}`,
                hour: getPart('hour'),
                minute: getPart('minute')
            }
        },

        ensureAlarmAudioContext() {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext
            if (!AudioContextClass) {
                return null
            }

            if (!this.alarmAudioContext) {
                this.alarmAudioContext = new AudioContextClass()
            }

            if (this.alarmAudioContext.state === 'suspended') {
                this.alarmAudioContext.resume()
            }

            return this.alarmAudioContext
        },

        playAlarmBeep() {
            const audioContext = this.ensureAlarmAudioContext()
            if (!audioContext) {
                return
            }

            const oscillator = audioContext.createOscillator()
            const gainNode = audioContext.createGain()
            const startTime = audioContext.currentTime

            oscillator.type = 'sine'
            oscillator.frequency.setValueAtTime(880, startTime)
            oscillator.connect(gainNode)
            gainNode.connect(audioContext.destination)

            gainNode.gain.setValueAtTime(0.0001, startTime)
            gainNode.gain.exponentialRampToValueAtTime(0.18, startTime + 0.02)
            gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.35)

            oscillator.start(startTime)
            oscillator.stop(startTime + 0.38)
        },

        startAlarmBeep() {
            this.clearAlarmBeep()

            this.playAlarmBeep()
            this.alarmBeepTimer = window.setInterval(() => {
                this.playAlarmBeep()
            }, 800)
        },

        clearAlarmBeep() {
            if (this.alarmBeepTimer) {
                window.clearInterval(this.alarmBeepTimer)
                this.alarmBeepTimer = null
            }
        }

    }
}
