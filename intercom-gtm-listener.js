/* Intercom listener by MD Niamul - mdniamul.com */
// Uses Intercom's own Messenger JavaScript API callbacks. It does not
// install Intercom: keep your own Intercom code (with your app ID) on
// the site. It waits for window.Intercom and never creates it, because
// Intercom's install code only loads the Messenger when it is missing.
(function () {
  if (window.__mdnIntercomListener) return; // tag fired twice: keep one copy
  window.__mdnIntercomListener = true;

  var EVENT = 'intercom_chat';
  var SEEN = 'mdn_intercom_convs'; // conversations already counted in this tab
  var last = {};
  var unread = null;

  function seen(id) {
    try {
      var list = JSON.parse(sessionStorage.getItem(SEEN) || '[]');
      if (list.indexOf(id) > -1) return true;
      list.push(id); sessionStorage.setItem(SEEN, JSON.stringify(list.slice(-20)));
    } catch (e) {}
    return false;
  }

  function push(action) {
    var now = new Date().getTime();
    if (last[action] && now - last[action] < 1000) return; // one push per action
    last[action] = now;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: EVENT, chat_action: action, page_path: location.pathname });
  }

  function bind(ic) {
    ic('onShow', function () { push('messenger_opened'); });
    ic('onHide', function () { push('messenger_closed'); });
    ic('onConversationStart', function (id) { if (!id || !seen('s' + id)) push('conversation_started'); });
    ic('onUserEmailSupplied', function () { push('email_supplied'); });
    ic('onMeetingBooked', function () { push('meeting_booked'); });
    ic('onUnreadCountChange', function (n) {
      n = Number(n) || 0;
      var before = unread; unread = n;
      if (before !== null && n > before) push('reply_received'); // first call is the current count
    });
  }

  (function wait(tries) {
    if (typeof window.Intercom === 'function') return bind(window.Intercom);
    if (tries < 240) setTimeout(function () { wait(tries + 1); }, 250); // up to 60 seconds
  })(0);
})();
