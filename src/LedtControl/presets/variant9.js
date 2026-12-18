Songs.variant9 = {
    name: "variant 9",
    description: "",
    channels: [
        Object.assign(new ConfiguratorPreset(), {
            channel: 3,
            config: "random-3"
        }),
        
        Object.assign(new RepeaterPreset(), {
            channel: 4,
            animation: Constants.AnimationTypes.allSingleChaseUp,
            modifier: 81,
            repeat: 151,
            colors: [Colors.Red, Colors.White],
            fade: Constants.FadeTypes.none
        }),
        Object.assign(new RepeaterPreset(), {
            channel: 5,
            animation: Constants.AnimationTypes.allSingleChaseDown,
            modifier: 100,
            repeat: 1,
            colors: [Colors.Red],
            fade: Constants.FadeTypes.pulse
        })
    ]
};
