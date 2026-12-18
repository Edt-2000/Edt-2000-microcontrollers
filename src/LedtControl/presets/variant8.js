Songs.variant8 = {
    name: "variant 8",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "random-1"
        }),
        
        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.oneSingleChaseUp,
            modifier: 40,
            repeat: 1,
            colors: [Colors.SeaGreen],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.oneSingleChaseUp,
            modifier: 40,
            repeat: 1,
            colors: [Colors.Turquoise],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.oneSingleChaseUp,
            modifier: 40,
            repeat: 1,
            colors: [Colors.Blue],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.oneSingleChaseUp,
            modifier: 40,
            repeat: 1,
            colors: [Colors.Purple],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new InvokerPreset(), {
            channel: 2,
            animation: Constants.AnimationTypes.noise,
            modifier: 69
        })
    ]
};
