function Grunhir () {
    basic.pause(500)
    custom.forWithStep(10, 90, 1, function (abrirBoca) {
        robotbit.Servo(robotbit.Servos.S1, abrirBoca)
        basic.pause(50)
    })
    basic.pause(100)
    custom.forWithStep(90, 10, -1, function (abrirBoca) {
        robotbit.Servo(robotbit.Servos.S1, abrirBoca)
        basic.pause(50)
    })
}
function paraDir () {
    basic.pause(500)
    custom.forWithStep(90, 30, -1, function (virarDir) {
        robotbit.Servo(robotbit.Servos.S7, virarDir)
        robotbit.Servo(robotbit.Servos.S6, virarDir)
        basic.pause(50)
    })
    basic.pause(100)
    Grunhir()
    custom.forWithStep(30, 90, 1, function (virarDir) {
        robotbit.Servo(robotbit.Servos.S7, virarDir)
        robotbit.Servo(robotbit.Servos.S6, virarDir)
        basic.pause(50)
    })
}
function paraEsq () {
    basic.pause(500)
    custom.forWithStep(90, 120, 1, function (virarEsq) {
        robotbit.Servo(robotbit.Servos.S7, virarEsq)
        robotbit.Servo(robotbit.Servos.S6, virarEsq)
        basic.pause(50)
    })
    basic.pause(100)
    Grunhir()
    custom.forWithStep(120, 90, -1, function (virarEsq) {
        robotbit.Servo(robotbit.Servos.S7, virarEsq)
        robotbit.Servo(robotbit.Servos.S6, virarEsq)
        basic.pause(50)
    })
}
function Rugir () {
    basic.pause(500)
    custom.forWithStep(10, 120, 1, function (rugido) {
        robotbit.Servo(robotbit.Servos.S8, rugido)
        basic.pause(50)
    })
    basic.pause(100)
    custom.forWithStep(120, 10, -1, function (rugido) {
        robotbit.Servo(robotbit.Servos.S8, rugido)
        basic.pause(50)
    })
}
robotbit.Servo(robotbit.Servos.S8, 20)
robotbit.Servo(robotbit.Servos.S7, 90)
robotbit.Servo(robotbit.Servos.S6, 90)
basic.forever(function () {
    Grunhir()
    paraDir()
    paraEsq()
    Rugir()
})
