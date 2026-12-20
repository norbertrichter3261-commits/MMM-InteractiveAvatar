Module.register("MMM-InteractiveAvatar", {
    defaults: {
        avatarName: "Nova",
        greeting: "Hallo! Klicke auf mich, um zu sprechen.",
        language: "de-DE"
    },

    start: function () {
        this.status = "idle"; // idle, listening, speaking
        this.subtitle = this.config.greeting;
        this.setupSpeechRecognition();
    },

    getStyles: function () {
        return ["MMM-InteractiveAvatar.css"];
    },

    getDom: function () {
        const wrapper = document.createElement("div");
        wrapper.className = "avatar-container";

        // Animierter Avatar-Kreis / Gesicht
        const orb = document.createElement("div");
        orb.className = `avatar-orb ${this.status}`;
        
        const eyeLeft = document.createElement("div");
        eyeLeft.className = "avatar-eye left";
        const eyeRight = document.createElement("div");
        eyeRight.className = "avatar-eye right";
        const mouth = document.createElement("div");
        mouth.className = "avatar-mouth";

        orb.appendChild(eyeLeft);
        orb.appendChild(eyeRight);
        orb.appendChild(mouth);

        // Klick-Interaktion zum Starten der Spracherkennung
        orb.addEventListener("click", () => {
            this.startListening();
        });

        // Untertitel / Status-Text
        const text = document.createElement("div");
        text.className = "avatar-subtitle";
        text.innerHTML = this.subtitle;
