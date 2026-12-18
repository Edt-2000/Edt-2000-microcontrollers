Songs.variant1 = {
    name: "variant 1",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "random-1"
        }),

        Object.assign(new InvokerPreset(), {
            channel: 2,
            animation: Constants.AnimationTypes.strobo,
            modifier: 3,
            colors: [Colors.Green, Colors.Red, Colors.Orange]
        }),

        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 64,
            repeat: 10,
            colors: [Colors.Green, Colors.Orange],
            fade: Constants.FadeTypes.oneByOne
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 1,
            repeat: 255,
            colors: [Colors.White],
            fade: Constants.FadeTypes.pulse
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 10,
            repeat: 127,
            colors: [Colors.Red],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 10,
            repeat: 127,
            colors: [Colors.Orange],
            fade: Constants.FadeTypes.sparkle
        })
    ]
};
