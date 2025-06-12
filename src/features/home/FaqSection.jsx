import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const faqs = [
  {
    question: "What is this application about?",
    answer: "This platform allows you to create, submit, and grade assignments collaboratively with your friends in a group-study environment."
  },
  {
    question: "Can I grade other users' assignments?",
    answer: "Yes! Every user can grade their friends’ submissions and provide constructive feedback to help them improve."
  },
  {
    question: "How do I submit an assignment?",
    answer: "You can go to the assignment page, choose the task, upload your file or response, and hit 'Submit'."
  },
  {
    question: "Is there a deadline feature?",
    answer: "Yes, when creating an assignment, you can set a due date so users are notified and can stay on track."
  },
  {
    question: "Is my progress saved automatically?",
    answer: "Absolutely. Your submissions, grading, and feedback are all stored securely and updated in real time."
  }
];

const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 py-4">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left focus:outline-none"
      >
        <span className="text-lg font-medium text-gray-800 dark:text-gray-100">{faq.question}</span>
        {isOpen ? (
          <FaChevronUp className="text-indigo-500 dark:text-indigo-400" />
        ) : (
          <FaChevronDown className="text-gray-500 dark:text-gray-400" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white dark:bg-gray-900 py-20 px-4 md:px-12 transition-colors duration-300">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg mb-10">
          Answers to common questions about using the group study platform.
        </p>
        <div className="text-left space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => toggleFAQ(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
