// Intial lesson with Claude.
/*
  TIMING
  cycle      one loop of the pattern; here, one bar of 4 beats
  setcpm     cycles per minute, so BPM / 4

  INSIDE THE "QUOTES" (double quotes only)
  a b c      steps, sharing the cycle equally
  *4         repeat 4 times within that step's slot
  ~          rest (silence)
  c2, eb4    note + octave; b = flat, lower number = deeper

  SOUNDS
  bd hh cp   bass drum, hi-hat, clap (samples)
  sawtooth   bright, buzzy synth wave
  square     hollower synth wave

  SHAPING
  gain       volume
  decay      seconds to fade down to the sustain level
  sustain    level held after decay; 0 = pluck
  delay      echo amount
  room       reverb amount
  lpf        low-pass filter: cuts frequencies above this (Hz)

  CHANGE OVER TIME
  sine       smooth wave, 0 to 1 and back
  range      rescales it to min, max
  slow(8)    stretches it over 8 cycles
  rev        plays the cycle backwards
  lastOf     applies a function on the last of every n cycles

  OUTPUT
  stack      plays patterns together
  color      colour in the visuals
  _pianoroll inline timeline of events
*/

// setcpm(120/4) // House ~120 BPM 
setcpm(138/4) // Trance 130-140 BPM
// setcpm(170/4) // Drum & Bass ~170 BPM 
const backwards = p => p.rev()

const kick  = sound("bd*4").color("blue")
const hats  = sound("hh*8").gain(0.4).color("red")
const claps = sound("~ cp ~ cp").color("yellow")
const bass  = note("c2*4 c2*4 eb2*4 g1*4")
  .sound("sawtooth").gain(0.5).color("green")
const lead = note("c4 ~ eb4 g4 ~ bb4 eb4 ~")
  .sound("square").decay(0.15).sustain(0)
  .gain(0.4).delay(0.5).room(0.5)
  .color("magenta")

const slowSweep = p => p.lpf(sine.range(200, 3000).slow(8))

stack(
  kick, hats, claps,
  slowSweep(bass),
  lead.lastOf(4, backwards)
)._pianoroll()
