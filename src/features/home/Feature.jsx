import { FaTasks, FaUserFriends, FaCheckCircle, FaCommentDots, FaRegClock } from 'react-icons/fa';

const features = [
  {
    icon: <FaTasks className="text-indigo-500 dark:text-indigo-400 text-3xl" />,
    title: "Create Assignments",
    description: "Easily create tasks and assignments for your study group with deadlines and instructions."
  },
  {
    icon: <FaCheckCircle className="text-green-500 dark:text-green-400 text-3xl" />,
    title: "Submit Work",
    description: "Upload and manage your assignment submissions with a streamlined, user-friendly interface."
  },
  {
    icon: <FaUserFriends className="text-blue-500 dark:text-blue-400 text-3xl" />,
    title: "Grade Friends",
    description: "Evaluate your peers' submissions and help them improve through collaborative grading."
  },
  {
    icon: <FaCommentDots className="text-pink-500 dark:text-pink-400 text-3xl" />,
    title: "Real-time Feedback",
    description: "Receive instant feedback and comments from your friends to boost your learning process."
  },
  {
    icon: <FaRegClock className="text-yellow-500 dark:text-yellow-400 text-3xl" />,
    title: "Track Progress",
    description: "Monitor assignment progress, submission status, and grading in a centralized dashboard."
  }
];

const FeatureSection = () => {
  return (
    <section className="bg-gray-100 dark:bg-gray-900 py-16 px-4 md:px-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">Key Features</h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg mb-12">
          Empower your study group with these powerful tools designed for collaborative success.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-transparent dark:border-gray-700"
            >
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
