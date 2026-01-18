import { Mail, Send, Phone, MapPin } from "lucide-react";
import "./Contact.css";

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent! (Add your backend logic here)");
    };

    return (
        <section className="contact">
            {/* Header */}
            <div className="contact-header">
                <h2>Start a Conversation</h2>
                <p>
                    Whether you have a project idea, a collaboration proposal,
                    or just want to chat — my inbox is always open.
                </p>
            </div>

            <div className="contact-content">
                {/* Info */}
                <div className="contact-info">
                    <div className="info-card">
                        <div className="icon"><Mail size={20} /></div>
                        <div>
                            <p className="label">Reach me at</p>
                            <p className="value">yourname@email.com</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="icon"><Phone size={20} /></div>
                        <div>
                            <p className="label">Call or WhatsApp</p>
                            <p className="value">+1234567890</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="icon"><MapPin size={20} /></div>
                        <div>
                            <p className="label">Currently working from</p>
                            <p className="value">New Bangladesh</p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="contact-form">
                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div>
                                <label>Full Name</label>
                                <input type="text" placeholder="Your Name" required />
                            </div>
                            <div>
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder=" contact@yourdomain.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label>Start a Conversation</label>
                            <textarea
                                placeholder="Share your project ideas here..."
                                rows="4"
                                required
                            ></textarea>
                        </div>

                        <button type="submit">
                            Say Hello <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
