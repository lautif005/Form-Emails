import React, {useRef} from "react";
import emailjs from "@emailjs/browser";

export default function Form() {

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();
        // emailjs.sendForm(service_id, templateID, formValues, publicKey);
        emailjs.sendForm("service_2cal91j", "template_iumask6", form.current, "4ox8_8TjXbbyZ93yT").then(() => {
            alert("Message sent successfully!");
            form.current.reset();
        },
        (error) => {
            alert("Failder to send message, please try again." + error.text);
        }
    );
    }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4 rounded-4" style={{ maxWidth: "500px", margin: "0 auto" }}>
        <h2 className="text-center mb-4 text-primary">Form</h2>
        <form ref={form} onSubmit={sendEmail}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-bold">Name</label>
            <input type="text" className="form-control" id="name" name="name" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-bold">Email</label>
            <input type="email" className="form-control" id="email" name="email" placeholder="Enter your email" required />
          </div>

          <div className="mb-3">
            <label htmlFor="subject" className="form-label fw-bold">Subject</label>
            <input type="text" className="form-control" id="subject" name="subject" placeholder="Subject" required />
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label fw-bold">Message</label>
            <textarea className="form-control" id="message" name="message" rows="4" placeholder="Write your message..." required></textarea>
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary btn-lg rounded-3">Send</button>
          </div>
        </form>
      </div>
    </div>
  );
}
