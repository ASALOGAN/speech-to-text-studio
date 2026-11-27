class PCMProcessor extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0];

    if (!input.length) {
      return true;
    }

    const samples = input[0];

    this.port.postMessage(samples);

    return true;
  }
}

registerProcessor('pcm-processor', PCMProcessor);
