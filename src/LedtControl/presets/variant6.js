Songs.variant6 = {
    name: "variant 6",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "center-2"
        }),
        
        Object.assign(new InvokerPreset(), {
            channel: 2,
            animation: Constants.AnimationTypes.strobo,
            modifier: 237,
            colors: [Colors.Red, Colors.Blue],
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.allDoublePulse,
            modifier: 143,
            repeat: 40,
            colors: [Colors.Red, Colors.Blue],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.allSinglePulse,
            modifier: 143,
            repeat: 4,
            colors: [Colors.Red, Colors.Blue],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.allSingleChaseLeft,
            modifier: 143,
            repeat: 5,
            colors: [Colors.Red, Colors.Blue],
            fade: Constants.FadeTypes.oneByOne
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.allSingleChaseRight,
            modifier: 143,
            repeat: 85,
            colors: [Colors.Red, Colors.Blue],
            fade: Constants.FadeTypes.pulse
        })
    ]
};
