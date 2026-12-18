Songs.variant11 = {
    name: "variant 11",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "random-3"
        }),
        
        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.allSingleChaseLeft,
            modifier: 147,
            repeat: 85,
            colors: [Colors.Green],
            fade: Constants.FadeTypes.none
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.allSinglePulse,
            modifier: 161,
            repeat: 123,
            colors: [Colors.Red],
            fade: Constants.FadeTypes.none
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.allDoublePulse,
            modifier: 147,
            repeat: 191,
            colors: [Colors.Red, Colors.Green],
            fade: Constants.FadeTypes.pulse
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.allSinglePulse,
            modifier: 31,
            repeat: 123,
            colors: [Colors.Red, Colors.Green],
            fade: Constants.FadeTypes.fadeAll
        })
    ]
};
