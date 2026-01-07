let moistureLevel = 0
function data () {
    datalogger.log(
    datalogger.createCV("light", input.lightLevel()),
    datalogger.createCV("temp", input.temperature()),
    datalogger.createCV("wind", pins.analogReadPin(AnalogPin.P0))
    )
}
input.onButtonPressed(Button.AB, function () {
    moistureLevel = Math.map(pins.analogReadPin(AnalogReadWritePin.P1), 0, 750, 0, 100)
    basic.showNumber(moistureLevel)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.lightLevel())
})
input.onGesture(Gesture.Shake, function () {
    if (input.temperature() > 40) {
        basic.showIcon(IconNames.Sad)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Wawawawaa), music.PlaybackMode.InBackground)
    } else if (input.temperature() < 40) {
        basic.showIcon(IconNames.Happy)
    } else {
    	
    }
    basic.clearScreen()
})
loops.everyInterval(10000, function () {
    serial.writeLine("" + input.temperature())
    serial.writeLine("" + (input.lightLevel()))
})
loops.everyInterval(500, function () {
    data()
})
basic.forever(function () {
    serial.writeLine("" + (input.lightLevel()))
    serial.writeLine("" + (moistureLevel))
    serial.writeLine("" + (input.temperature()))
})
basic.forever(function () {
    moistureLevel = Math.map(pins.analogReadPin(AnalogReadWritePin.P1), 0, 750, 0, 3)
    if (moistureLevel < 1) {
        basic.showLeds(`
            . . . . .
            . # . # .
            . . . . .
            . # # # .
            # . . . #
            `)
    } else if (moistureLevel >= 1) {
        basic.showLeds(`
            . . . . .
            . # . # .
            . . . . .
            # . . . #
            . # # # .
            `)
    } else {
        basic.showLeds(`
            . . . . .
            # . . . #
            . . . . .
            # # # # #
            . . . . .
            `)
    }
})
