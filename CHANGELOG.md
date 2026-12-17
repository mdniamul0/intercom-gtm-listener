# Changelog

## v1.0.0 (2026-11-23)

- First release of the free Intercom GTM listener (checked against Intercom's Messenger code on js.intercomcdn.com and @intercom/messenger-js-sdk 0.0.20, November 2026).
- Fires `intercom_chat` with `chat_action` = messenger_opened, messenger_closed, conversation_started, reply_received, email_supplied or meeting_booked.
- Only listens: never installs, boots or updates Intercom and never creates `window.Intercom`. Works when GTM loads first.
- One conversation_started per conversation (also across pages). One copy when the tag fires twice.
- Never sends the visitor's name, email or message text.
