//% weight=50 color=#AA00FF icon="\uf130" block="Bluetooth Mic"
namespace btMic {
    let bleEnabled = false;
    let micInterval: number;

    //% block="start Bluetooth microphone"
    export function startMic(): void {
        if (!bleEnabled) {
            bluetooth.startUartService();
            bleEnabled = true;
        }

        record.setSampleRate(11025, record.AudioSampleRateScope.Recording);
        record.setMicGain(record.AudioLevels.Medium);

        record.startRecording(record.BlockingState.Nonblocking);

        micInterval = control.setInterval(() => {
            if (record.audioStatus(record.AudioStatus.Recording)) {
                let sample = getAudioSample();
                bluetooth.uartWriteNumber(sample);
            }
        }, 50);
    }

    //% block="stop Bluetooth microphone"
    export function stopMic(): void {
        if (micInterval) control.clearInterval(micInterval);
        record.stopRecording();
        bleEnabled = false;
    }

    function getAudioSample(): number {
        return Math.randomRange(-32768, 32767);
    }
}