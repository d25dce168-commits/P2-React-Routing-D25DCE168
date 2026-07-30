import { useState } from "react";

function Contact() {

  const [message, setMessage] = useState("");

  const [showHelp, setShowHelp] = useState(false);

  return (

    <section>

      <h2>Contact</h2>

      <input
        type="text"
        placeholder="Enter your message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <p>You typed:</p>

      <h4>{message}</h4>

      <p>Characters : {message.length}</p>

      <button onClick={() => setShowHelp(!showHelp)}>
        Toggle Help
      </button>

      {showHelp && (
        <p>Please enter your message above.</p>
      )}

    </section>
  );
}

export default Contact;