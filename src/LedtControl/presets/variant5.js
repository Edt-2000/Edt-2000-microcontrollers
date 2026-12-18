Songs.variant5 = {
    name: "variant 5",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "random-3"
        }),
        
        Object.assign(new InvokerPreset(), {
            channel: 2,
            animation: Constants.AnimationTypes.strobo,
            modifier: 238,
            colors: [Colors.Pink],
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.allSingleChaseDown,
            modifier: 143,
            repeat: 40,
            colors: [Colors.Pink],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.allSingleChaseUp,
            modifier: 143,
            repeat: 4,
            colors: [Colors.Pink],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 6,
            animation: Constants.AnimationTypes.allSingleChaseLeft,
            modifier: 143,
            repeat: 5,
            colors: [Colors.Pink],
            fade: Constants.FadeTypes.fadeAll
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 7,
            animation: Constants.AnimationTypes.allSingleChaseRight,
            modifier: 143,
            repeat: 85,
            colors: [Colors.Pink],
            fade: Constants.FadeTypes.fadeAll
        })
    ]
};
