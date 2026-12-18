Songs.variant7 = {
    name: "variant 7",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "linear-1"
        }),
        
        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 65,
            repeat: 20,
            colors: [Colors.Orange],
            fade: Constants.FadeTypes.oneByOne
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 65,
            repeat: 20,
            colors: [Colors.Pink],
            fade: Constants.FadeTypes.oneByOne
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 65,
            repeat: 20,
            colors: [Colors.Orange],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.onePartialSinglePulse,
            modifier: 65,
            repeat: 20,
            colors: [Colors.Pink],
            fade: Constants.FadeTypes.sparkle
        }),
        Object.assign(new InvokerPreset(), {
            channel: 2,
            animation: Constants.AnimationTypes.noise,
            modifier: 69
        })
    ]
};
