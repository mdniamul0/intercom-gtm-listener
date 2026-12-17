# Intercom GTM Event Listener

**Free Google Tag Manager listener for Intercom tracking.** It fires an `intercom_chat` event when the Messenger opens or closes, a conversation starts, a reply comes in, the visitor gives an email and a meeting is booked, so you can track Intercom leads in GA4, Google Ads and Meta.

![Intercom GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/intercom-gtm-listener/

---

## What it does

Your Intercom install code gives your page `window.Intercom`, the Messenger JavaScript API. This listener adds its own callbacks (`onShow`, `onHide`, `onConversationStart`, `onUnreadCountChange`, `onUserEmailSupplied`, `onMeetingBooked`) and pushes one clean event.

```js
{
  event: 'intercom_chat',
  chat_action: 'conversation_started', // messenger_opened, messenger_closed, reply_received, email_supplied, meeting_booked
  page_path: '/pricing/'
}
```

Built-in safety:

- Only listens. Many Intercom tracking scripts paste Intercom's install code into GTM again, which overwrites your `intercomSettings` (app ID and user data) and can load the wrong workspace when GTM runs first
- Waits for your Intercom code, so it works when GTM loads first, and never creates `window.Intercom`
- One conversation_started per conversation, also when the visitor moves to another page
- One copy only when the tag fires twice. Intercom keeps every callback in a list, so a second copy would double everything
- Never sends the visitor's name, email or message text

## Install in 6 steps

1. Keep your own Intercom install code on your site. Remove any second copy of it from GTM.
2. **GTM → Tags → New → Custom HTML.** Paste [`intercom-gtm-listener.html`](intercom-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `intercom_chat`. For leads add `chat_action` matches RegEx `^(conversation_started|email_supplied|meeting_booked)$`.
4. **Variables → New → Data Layer Variable**: `chat_action`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Contact` event on the lead trigger.
6. **Preview**, open the Messenger, start a test conversation and answer it, then **Publish**.

## Files

| File | What it is |
|---|---|
| `intercom-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `intercom-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/intercom-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/intercom-gtm-listener/#advanced

## Need more data? Advanced version

The free code tells you when a conversation starts. The **advanced version** also sends the conversation ID, the Intercom visitor and contact IDs, role, the email and name Intercom knows for logged-in users (SHA-256 hashed), Messenger time, conversation ended, UTM values, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. The code starts from $89, and setup packages are available:

- Prices: https://mdniamul.com/gtm-event-listeners/intercom-gtm-listener/#pricing
- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Using another chat tool? See the [LiveChat listener](https://mdniamul.com/gtm-event-listeners/livechat-gtm-listener/) and the [Crisp listener](https://mdniamul.com/gtm-event-listeners/crisp-chat-gtm-listener/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** GTM or Intercom does not load on the page, or Intercom loads more than a minute after GTM.
- **See what Intercom sends:** run `Intercom('onConversationStart',id=>console.log('start',id))` in the console, then send a message.
- **Wrong Messenger or lost user data:** a second copy of Intercom's install code is in GTM. Remove it.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Intercom is a trademark of its owner. This project is not made by Intercom.
