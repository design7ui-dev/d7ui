# AI Agent

Components for voice and agent interfaces. The kit draws the interface; recording, recognition, speech and haptics stay with your app. Every component below is exported from `@design7/react-native`, and runs live in a phone frame in the [React Native demo](https://d7ui.com/react-native/components/react-native/agent).

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

<RnPhone example="rn-agent-orb" page="agent" title="AI Agent on a phone" />

## AgentOrb

An avatar for an agent. Each state has its own shape and motion, so colour is never the only cue. It follows the system reduce motion setting.

```tsx
<AgentOrb state="listening" level={0.6} size={96} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state` | `idle | listening | thinking | speaking | error` | — | What the agent is doing. |
| `level` | `number` | `0` | Input loudness from 0 to 1 while listening. |
| `size` | `number` | `96` | Diameter in points. |
| `announce` | `boolean` | `true` | Announce each change of state. |
| `reduceMotion` | `boolean` | system | Turn motion off. |

**Accessibility**

- The state is the accessible name and is announced when it changes.
- Thinking keeps moving so it never looks frozen; with reduced motion it shows a still mark.

## VoiceComposer

The orb, a transcript, one large talk button and optional mode and Stop buttons.

```tsx
<VoiceComposer state={state} transcript={transcript}
  onStart={start} onEnd={end} onInterrupt={stop} onHaptic={haptic} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state` | `AgentOrbState` | — | What the agent is doing. |
| `mode / onModeChange` | `push-to-talk | hands-free` | `push-to-talk` | Hold to talk, or tap to start and stop. |
| `permission` | `granted | undetermined | denied | restricted` | `granted` | Shows a request or a settings button when needed. |
| `transcript` | `{ text, final }` | — | Partial text is dimmed and not announced. |
| `onStart / onEnd / onInterrupt` | `function` | — | Talk started, ended, and Stop. |
| `onHaptic` | `(kind) => void` | — | Hook for your haptics. |

**Accessibility**

- A double tap starts and stops listening for screen reader and switch users.
- Final transcripts are announced once; partial text is not.
- Each microphone permission state has a message and an action.

## AgentStatus

The orb, what the agent is doing now, a step progress bar, elapsed time and Try again on an error.

```tsx
<AgentStatus state="thinking" steps={steps} elapsedMs={4200} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state` | `AgentOrbState` | — | Same values as `AgentOrb`. |
| `activity` | `string` | — | What it is doing now. |
| `steps` | `ChatPlanStep[]` | — | Finished steps fill the progress bar. |
| `elapsedMs` | `number` | — | Shown once it passes a second. |
| `error / onRetry` | `string / () => void` | — | Message and a Try again button. |

**Accessibility**

- Progress is read as "Step 1 of 3".
- Changes of state are announced, not every tick of the timer.

## VoiceScreen (`0.11.0`)

A full-screen voice conversation: a large `AgentOrb` in the middle, round buttons in the header and a bottom bar with an optional text field, a mute button and a close button. The screen only shows the state; your app owns the speech engine.

```tsx
<VoiceScreen
  state="listening" level={micLevel}
  status={{ title: 'Listening', subtitle: 'Go ahead, I am here' }}
  muted={muted} onMutedChange={setMuted}
  settings={[{ key: 'voice', label: 'Voice', value: 'Warm' }]}
  onSubmitText={send} onClose={close}
/>
```

- `status` shows a heading above the orb, and `micBlocked` shows a notice when the microphone is not allowed.
- `level` (0 to 1) swells the orb while listening. `onMenu` adds a menu button; `settings` adds a settings button that opens a sheet.
- Every control is at least 44 pt, the state is announced, and `reduceMotion` stills the orb.
