import { FaTasks, FaUserFriends, FaCheckCircle, FaCommentDots, FaRegClock } from 'react-icons/fa';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 3
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const features = [
  {
    icon: <FaTasks className="text-indigo-500 dark:text-indigo-400 text-4xl" />,
    title: "Create Assignments",
    description: "Easily create tasks and assignments for your study group with deadlines and instructions."
  },
  {
    icon: <FaCheckCircle className="text-green-500 dark:text-green-400 text-4xl" />,
    title: "Submit Work",
    description: "Upload and manage your assignment submissions with a streamlined, user-friendly interface."
  },
  {
    icon: <FaUserFriends className="text-blue-500 dark:text-blue-400 text-4xl" />,
    title: "Grade Friends",
    description: "Evaluate your peers' submissions and help them improve through collaborative grading."
  },
  {
    icon: <FaCommentDots className="text-pink-500 dark:text-pink-400 text-4xl" />,
    title: "Real-time Feedback",
    description: "Receive instant feedback and comments from your friends to boost your learning process."
  },
  {
    icon: <FaRegClock className="text-yellow-500 dark:text-yellow-400 text-4xl" />,
    title: "Track Progress",
    description: "Monitor assignment progress, submission status, and grading in a centralized dashboard."
  }
];

const FeatureSection = () => {
  return (
    <section className="bg-gray-100 dark:bg-gray-900 py-20 px-4 md:px-12 transition-colors duration-300">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto text-center"
      >
        <motion.h2
          className="text-4xl font-bold text-gray-800 dark:text-white mb-4"
          variants={item}
        >
          Key Features
        </motion.h2>
        <motion.p
          className="text-gray-600 dark:text-gray-300 text-lg mb-12"
          variants={item}
        >
          Empower your study group with these powerful tools designed for collaborative success.
        </motion.p>

        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={item}
              whileHover={{ scale: 1.1, boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md cursor-pointer transition duration-300 border border-transparent dark:border-gray-700 hover:border-indigo-400 dark:hover:border-indigo-500"
            >
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FeatureSection;
