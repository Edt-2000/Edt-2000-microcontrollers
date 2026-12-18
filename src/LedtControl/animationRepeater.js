class AnimationRepeater extends AnimationElementBase {
    state = new AnimationState();
    previousAnimation = 0;
    animationIndex = 0;

    constructor() {
        super();
    }

    connectedCallback() {
        const keys = this.dataset.key.split(',');

        this.initialize();

        window.addEventListener("keydown", (e) => {
            if (!e.repeat && keys.includes(e.code)) {
                e.preventDefault();
                this.onKeyDown();
            }
            if (e.code === "Escape") {
                this.stop();
            }
        });

        this.channel = parseInt(this.dataset.channel);

        this.drawState();
    }

    initialize() {
        this.id = `invoker-${this.dataset.channel}-${this.dataset.key}`;

        let state = localStorage.getItem(this.id);
        if (state) {
            Object.assign(this.state, JSON.parse(state));
        }
    }

    onSelectUpdate(s) {
        this.state.Modifier = 1 + (s * 2);

        this.storeAndDraw();
    }

    onIntensityUpdate(i) {
        this.state.Speed = 1 + (i * 2);
        this.state.RepeatTime = (145 - i) * 3;

        this.storeAndDraw();
    }

    onButtonPress(s, m, r) {
        if (s) {
            this.state.nextAnimation(this.channel);
        }
        if (m) {
            this.state.nextColorSet();
        }
        if (r) {
            this.state.nextFade();
        }

        this.storeAndDraw();
    }

    storeAndDraw() {
        this.drawState();
        localStorage.setItem(this.id, JSON.stringify(this.state));
    }

    onPreset(preset) {
        if (!(preset instanceof RepeaterPreset)) {
            return;
        }

        this.dataset.underPreset = true;

        this.state.setAnimation(preset.animation);
        this.state.setColorSet(preset.colors);
        this.state.setFade(preset.fade);
        this.state.Modifier = preset.modifier;
        this.state.Speed = preset.repeat;
        this.state.RepeatTime = (145 - (preset.repeat / 2)) * 3;

        this.drawState();
    }

    onReset() {
        this.initialize();

        this.drawState();
    }

    sendMessage(firstMessage) {
        let now = performance.now();
        let diff = now - this.previousAnimation;

        if (!firstMessage && diff < this.state.RepeatTime) {
            return;
        }
        this.previousAnimation = now;

        this.state.updateTick();

        let animation = this.state.getAnimation();

        let message = animation.generateMessage(this.state);

        this.webSocketHandler.send(this, message);
    }

    drawState() {
        const animation = Constants.Animations[this.state.Animation];
        const allowedAnimations = Constants.Animations.filter(x => x.selectable.includes(this.channel));
        const animationName = spaceCapitals(animation.name);
        const fade = spaceCapitals(Constants.Fades[this.state.Fade]);

        this.innerHTML = `<div>
            <h2 class="type">Repeater ${this.dataset.channel}</h2>
            <h2 class="animation">${leftPad(allowedAnimations.indexOf(animation) + 1, 2)}/${allowedAnimations.length}</h2>
            ${this.createSettingHtml(animationName, false, 's')}
            ${this.createValueHtml(this.state.Speed, "Repeat")}
            ${this.createValueHtml(this.state.Modifier, spaceCapitals(animation.modifierDescription))}
            ${this.createColorSetHtml(this.state.ColorSet, false, 'm')}
            ${this.createSettingHtml(fade, false, 'r')}
        </div>`
    }

    onKeyDown() {
        if (this.animationInterval) {
            this.stop();
        }
        else {
            if (this.animationInterval == null) {
                this.sendMessage(true);
                this.animationInterval = window.setInterval(() => this.sendMessage(), 0);
            }
        }
    }

    stop() {
        window.clearInterval(this.animationInterval);
        this.animationInterval = null;

        this.state.reset();
    }
}

customElements.define('animation-repeater', AnimationRepeater);
