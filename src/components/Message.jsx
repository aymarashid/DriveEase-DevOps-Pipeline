// Small notification shown at the bottom of the screen.
// It is only displayed when there is some text (conditional rendering).
function Message({ text }) {
  if (!text) return null;
  return <div className="message">{text}</div>;
}

export default Message;
