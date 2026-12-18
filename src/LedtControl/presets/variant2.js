Songs.variant2 = {
    name: "variant 2",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "random-3"
        }),

        Object.assign(new InvokerPreset(), {
            channel: 2,
            animation: Constants.AnimationTypes.strobo,
            modifier: 30,
            colors: [Colors.Turquoise, Colors.Pink]
        }),

        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.oneSinglePulse,
            modifier: 20,
            repeat: 1,
            colors: [Colors.Turquoise],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.oneSinglePulse,
            modifier: 20,
            repeat: 2,
            colors: [Colors.Pink],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 10,
            repeat: 8,
            colors: [Colors.Turquoise],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 10,
            repeat: 16,
            colors: [Colors.Pink],
            fade: Constants.FadeTypes.sparkle
        })
    ]
};
