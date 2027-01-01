# Chat & Agent UI

A complete, accessible chat surface for assistants and agents: a message list, composer, run controls and an artifact side panel, all driven by one headless chat engine. You bring any backend through an **adapter** (a streaming `send` function plus optional regenerate, approval, history and feedback hooks), and the UI renders streamed text, tool calls, reasoning, plans, questions from the agent, sub-agent status, citations and artifacts. `Chat` is the all-in-one component; for custom layouts, compose the individual parts (`MessageList`, `Composer`, `ConversationList`, `AgentStatusList`, `AskPrompt`, `PlanTimeline`, `ReasoningBlock`, `TypingIndicator`, and more) inside `ChatProvider`. The same engine and adapter model are available in React, Angular and React Native.

## Example

`createChatSimulator` (from `@design7/core`) is a scripted adapter for trying the UI without a backend; replace it with your own adapter or a fetch/WebSocket adapter in production.

::: code-group

```tsx [React]
import { Chat } from '@design7/react';
import { createChatSimulator } from '@design7/core';

const adapter = createChatSimulator();

export function Assistant() {
  return (
    <Chat
      adapter={adapter}
      title="Assistant"
      height={560}
      suggestions={['Summarise this report', 'Draft a reply']}
      composer={{ placeholder: 'Ask anything' }}
    />
  );
}
```

```ts [Angular]
import { Component } from '@angular/core';
import { D7ChatComponent } from '@design7/angular';
import { createChatSimulator } from '@design7/core';

@Component({
  selector: 'app-assistant',
  standalone: true,
  imports: [D7ChatComponent],
  template: `
    <d7-chat
      [adapter]="adapter"
      title="Assistant"
      [height]="560"
      [suggestions]="['Summarise this report', 'Draft a reply']"
      [composer]="{ placeholder: 'Ask anything' }"
    />
  `,
})
export class AssistantComponent {
  readonly adapter = createChatSimulator();
}
```

```tsx [React Native]
import { Chat } from '@design7/react-native';
import { createChatSimulator } from '@design7/core';

const adapter = createChatSimulator();

export function Assistant() {
  return (
    <Chat
      adapter={adapter}
      title="Assistant"
      suggestions={['Summarise this report', 'Draft a reply']}
      composer={{ placeholder: 'Ask anything' }}
    />
  );
}
```

:::

## Composing the parts

Wrap parts in `ChatProvider` (React and React Native) or `<d7-chat-provider>` (Angular) to share one engine, then place the parts yourself. `useChat` and `useChatContext` expose the engine and its current snapshot. Pass `engine` to share one engine between a conversation list and a chat.

```tsx
import { ChatProvider, MessageList, Composer, RunControls } from '@design7/react';

<ChatProvider adapter={adapter}>
  <MessageList />
  <RunControls />
  <Composer />
</ChatProvider>
```

## Model and tools menu

`ModelMenu` (`<d7-model-menu>`) picks one model and switches tools on or off. It opens above the composer; toggling a tool keeps it open.

```tsx
<ModelMenu
  models={[{ id: 'standard', label: 'Standard model' }, { id: 'fast', label: 'Fast model' }]}
  value={model}
  onChange={setModel}
  tools={[{ id: 'search', label: 'Search sources', checked: search }]}
  onToolToggle={(id, on) => setSearch(on)}
/>
```

## Agent parts

These render the structured parts an agent streams back. They take plain data, so you can also use them outside `Chat`.

| Part | React / React Native | Angular | Key props |
| --- | --- | --- | --- |
| Typing indicator | `TypingIndicator` | `d7-typing-indicator` | `label`, `elapsedMs`, `activity` |
| Reasoning | `ReasoningBlock` | `d7-reasoning-block` | `text`, `state` (`'streaming' \| 'done'`), `ms`, `showText`, `labels` |
| Plan | `PlanTimeline` | `d7-plan-timeline` | `steps`, `defaultOpen`, `labels` |
| Question from the agent | `AskPrompt` | `d7-ask-prompt` | `part`, `onAnswer` (Angular: `(answer)` output), `disabled`, `labels` |
| Sub-agents | `AgentStatusList` | `d7-agent-status-list` | `agents`, `renderNested` (Angular: `nested` template), `labels` |

- **Plan steps** are `{ id, title, status, detail? }` where `status` is `'pending' | 'running' | 'done' | 'failed' | 'skipped'`. The block shows a "done of total" count, is open while running and collapses once every step is done or skipped.
- **Ask parts** are `{ type: 'ask', id, question, options?, multiple?, answer? }`. Options render as buttons (single or multiple choice) and the chosen answer stays in the transcript.
- **Agent status parts** are `{ type: 'agent-status', agentId, name, status, detail? }` where `status` is `'idle' | 'working' | 'waiting' | 'done' | 'failed'`.
- `ReasoningBlock` opens while streaming and collapses when finished, showing "Thought for" plus the duration. Set `showText={false}` when the host only supplies a summary.

## `Chat` props

`Chat` accepts every `ChatProvider` prop (listed below) in addition to its own. If it is rendered inside an existing provider, it reuses that provider and ignores the provider props.

### Layout and content

| Prop | Type | Default | Purpose |
| --- | --- | --- | --- |
| `title` | `ReactNode` (Angular: `string`) | `'Assistant'` | Header title |
| `headerActions` | `ReactNode` | none | Extra header content such as buttons or a model picker (Angular: project `[d7ChatHeaderActions]`) |
| `hideHeader` | `boolean` | `false` | Hide the header |
| `layout` | `'page' \| 'panel' \| 'widget'` | `'page'` | Full page, side panel or floating widget layout (React and Angular) |
| `suggestions` | `readonly string[]` | none | Starter prompts shown on an empty conversation |
| `followUps` | `readonly string[]` | none | Follow-up prompts shown after a reply |
| `composer` | `ComposerProps` without `labels` | none | Composer settings: placeholder, upload adapter, accepted files, length and rows, slash commands, mentions, disabled state |
| `list` | `MessageListProps` without `suggestions`/`followUps` | none | Message list settings |
| `shortcuts` | `boolean` | `true` | Region shortcuts: Alt+1 focuses the composer, Alt+2 jumps to the conversation (React and Angular) |
| `className` | `string` | none | Extra class on the root |
| `height` | `number \| string` | none | Fixed height of the chat |
| `aria-label` | `string` | `'Chat'` | Accessible name of the chat group (React Native: `accessibilityLabel`) |
| `labels` | `Partial<ChatMessages>` | built-in English | Override any UI string |
| `keyboardVerticalOffset` | `number` | none | React Native only: distance from the top of the screen so the composer clears the keyboard on iOS |

The `ref` of the React and React Native `Chat` exposes `scrollToBottom()`, `scrollToMessage(id)` and `focusComposer()`.

### Provider props

| Prop | Type | Default | Purpose |
| --- | --- | --- | --- |
| `adapter` | `ChatAdapter` | none | Your backend: `capabilities` plus a streaming `send`, and optional `regenerate`, `continue`, `respondToolApproval`, `answerAsk`, `feedback`, `load`, `save`, `list`, `remove`, `rename` |
| `engine` | `ChatEngine` | none | Provide your own engine, for example shared between a list and a chat |
| `doc` / `defaultDoc` | `ChatDoc` | none | Controlled and initial conversation document |
| `onDocChange` | `(doc: ChatDoc) => void` | none | Called when the conversation changes (React and React Native) |
| `currentUser` / `assistant` | `ChatAuthor` | none | Author details for the user and the assistant |
| `queueWhileBusy` | `boolean` | none | Queue messages sent while a reply is streaming |
| `labels` | `Partial<ChatMessages>` | built-in English | Override UI strings |
| `announceReply` | `'summary' \| 'full' \| 'none'` | none | How much of a finished reply is announced to screen readers |
| `announceTools` | `boolean` | none | Announce tool activity |
| `draftStorageKey` | `string` | none | Persist the composer draft under this key (React Native also takes `draftStorage`) |
| `renderers` | `ChatRenderers` | none | Custom renderers for tool, artifact and data parts |
| `onEvent` | `(event: ChatHostEvent) => void` | none | Host event callback (React and React Native) |
| `preset` | `'bubbles' \| 'flat'` | `'bubbles'` | Message layout preset |
| `density` | `'comfortable' \| 'compact'` | none | Spacing density |
| `sendMode` | `'enter' \| 'mod-enter'` | none | Which key sends |
| `escToStop` | `boolean` | `true` | Esc in the composer stops generation |
| `groupTools` | `boolean` | none | Collapse runs of two or more tool calls into one "Used N tools" row |
| `showTimestamps` | `boolean` | none | Show message timestamps |
| `showUserAvatar` | `boolean` | none | Show the user's avatar |
| `windowAbove` | `number` | `150` | Message windowing starts above this many messages |
| `imagePolicy` | `ChatImagePolicy` | none | Policy for images in messages |
| `confirmExternalLinks` | `boolean` | none | Ask before opening external links |
| `showReasoningText` | `boolean` | none | Show reasoning text, not only its title |
| `onReport` / `onShare` | `(messageId: string) => void` | none | Message action callbacks |
| `onReadAloud` | `(messageId: string, text: string) => void` | none | Read-aloud callback |
| `onLinkClick` | `(href: string) => void` | none | Link click callback |

## Dictation, read aloud and maths

Added in suite 0.18.0. Both voice features are off until your app turns them on.

- Set `dictation` (and optionally `dictationLang`, for example `'en-IN'`) in the `composer` settings to add a microphone button.
- `readAloud` adds a read-aloud action to replies.
- Common maths written between `$$` marks is drawn as a formula.

> **Privacy:** the browser does the listening and the speaking. Some browsers send the audio to their own online service. Tell your users, and leave dictation off where that is not acceptable. The buttons appear only where the browser supports them.

## Servers with their own ids

`createServerChatAdapter({ send, load, list, rename, remove })` from `@design7/core` keeps the map between the chat's ids and your server's. `send` receives `conversationId`, `messageId` and `replacesId` in server terms; call `saved({ conversationId, messageId, replyId })` with the ids your server creates. `load` returns `{ id, title, messages }`, and `parentId` on a message keeps other versions of a reply.

## Notes

- **Live regions:** the chat has one polite status region and one assertive region (used for approvals). Streamed tokens are never announced, so screen readers are not flooded.
- **Keyboard:** Alt+1 focuses the composer and Alt+2 moves to the end of the conversation (disable with `shortcuts={false}`). Esc in the composer stops a running reply unless `escToStop` is `false`. In the composer, `/` opens a command menu and `@` a mention menu, both exposed as listboxes; Esc closes the menu.
- **Reduced motion:** the typing indicator's motion stops under `prefers-reduced-motion` on the web; the React Native indicator has no looping motion.
- **Tool approvals:** `ToolApproval` shows the exact arguments with approve once, approve for the session, or deny. On React Native, screen-reader focus lands on the prompt, never on Approve.
- **Grouped tools and artifacts:** the artifact side panel opens beside the conversation when an artifact part is selected and closes back to the composer.
