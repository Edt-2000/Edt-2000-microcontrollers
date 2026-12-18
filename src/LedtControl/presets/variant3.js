Songs.variant3 = {
    name: "variant 3",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "random-3"
        }),
        
        Object.assign(new InvokerPreset(), {
            channel: 2,
            animation: Constants.AnimationTypes.strobo,
            modifier: 239,
            colors: [Colors.Yellow, Colors.White]
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.allPartialSinglePulse,
            modifier: 177,
            repeat: 189,
            colors: [Colors.Yellow],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.allDoublePulse,
            modifier: 51,
            repeat: 213,
            colors: [Colors.Yellow],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.allDoubleChaseDown,
            modifier: 125,
            repeat: 60,
            colors: [Colors.Yellow],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.allDoubleChaseUp,
            modifier: 125,
            repeat: 60,
            colors: [Colors.Yellow],
            fade: Constants.FadeTypes.sparkle
        })
    ]
};
