"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import SectionHeader from '../Common/SectionHeader';
import { getRecaptchaToken } from '@/lib/recaptcha';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    fullName: '',
    email: '',
    subject: '',
    phone: '',
    message: '',
    website: '', // honeypot, hidden from people
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, recaptchaToken: await getRecaptchaToken('contact') }),
      });

      if (response.ok) {
        toast.success('Message sent successfully! We\'ll get back to you soon.');
        setFormData({ fullName: '', email: '', subject: '', phone: '', message: '', website: '' });
      } else {
        const err = await response.json().catch(() => ({}));
        if (err?.error) { toast.error(err.error); return; }
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="support" className="relative bg-gray-50 py-20 dark:bg-gray-900 sm:py-24">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <SectionHeader
          headerInfo={{
            title: 'GET IN TOUCH',
            subtitle: 'Contact Us',
            description: "Have a question or need a consultation? We'd love to hear from you.",
          }}
        />

        {/* Email Callout Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
            <a
              href="mailto:info@blktaxservices.com"
              className="inline-flex items-center gap-2 text-lg font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              <Mail className="h-5 w-5" /> info@blktaxservices.com
            </a>
            <span className="inline-flex items-center gap-2 text-lg text-gray-600 dark:text-gray-400">
              <Clock className="h-5 w-5" /> Email support 24/7
            </span>
          </div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Email us anytime, or fill out the form below and we'll get back to you as soon as possible.
          </p>
        </motion.div>

        {/* Form Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-800 sm:p-12"
        >
          <form onSubmit={handleSendMessage} className="space-y-6">
            <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
              <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} /></label>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                required
              />
              <input
                type="email"
                placeholder="Email address"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                required
              />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              />
              <input
                type="tel"
                placeholder="Phone number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              />
            </div>
            <textarea
              placeholder="Message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              required
            />
            <div className="flex flex-col items-center gap-4 pt-4 sm:flex-row sm:justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-blue-700 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="h-5 w-5" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;