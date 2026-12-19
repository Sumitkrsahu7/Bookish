import { Contact } from "../model/index.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const submitContact = async (req, res) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const subject =
      typeof req.body.subject === "string" ? req.body.subject.trim() : "";
    const message =
      typeof req.body.message === "string" ? req.body.message.trim() : "";

    if (!name || name.length < 2 || name.length > 100) {
      return res
        .status(400)
        .json({ message: "Name must be between 2 and 100 characters" });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid email address" });
    }
    if (!subject || subject.length < 3 || subject.length > 150) {
      return res
        .status(400)
        .json({ message: "Subject must be between 3 and 150 characters" });
    }
    if (!message || message.length < 10 || message.length > 2000) {
      return res
        .status(400)
        .json({ message: "Message must be between 10 and 2000 characters" });
    }

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
      status: "new",
    });

    return res.status(201).json({
      message: "Thank you for reaching out! Your message has been received.",
      id: contact.id,
    });
  } catch (error) {
    console.error("Submit contact error:", error.message);
    return res
      .status(500)
      .json({ message: "Failed to submit contact message" });
  }
};
