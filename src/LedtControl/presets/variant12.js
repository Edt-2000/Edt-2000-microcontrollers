Songs.variant12 = {
    name: "variant 12",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "random-1"
        }),
        
        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.allPartialSinglePulse,
            modifier: 1,
            repeat: 255,
            colors: [Colors.Yellow],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.oneSinglePulse,
            modifier: 255,
            repeat: 1,
            colors: [Colors.White],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.allPartialSinglePulse,
            modifier: 1,
            repeat: 255,
            colors: [Colors.Lime],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.allPartialSinglePulse,
            modifier: 1,
            repeat: 255,
            colors: [Colors.Blue],
            fade: Constants.FadeTypes.fadeAll
        })
    ]
};
