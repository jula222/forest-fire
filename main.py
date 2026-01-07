def on_button_pressed_a():
    
    def on_button_pressed_a2():
        basic.show_number(Highest)
    input.on_button_pressed(Button.A, on_button_pressed_a2)
    
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_gesture_shake():
    if input.temperature() > 40:
        basic.show_icon(IconNames.SAD)
        music._play_default_background(music.built_in_playable_melody(Melodies.WAWAWAWAA),
            music.PlaybackMode.IN_BACKGROUND)
    elif input.temperature() < 40:
        basic.show_icon(IconNames.HAPPY)
    else:
        pass
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

value = 0
Highest = 0
serial.redirect_to_usb()

def on_every_interval():
    serial.write_line("" + str((input.temperature())))
    basic.show_number(input.temperature())
loops.every_interval(10000, on_every_interval)

def on_forever():
    global value, Highest
    value = pins.analog_read_pin(AnalogPin.P0)
    if value > Highest:
        Highest = value
basic.forever(on_forever)

def on_forever2():
    pass
basic.forever(on_forever2)
