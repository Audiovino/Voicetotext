import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  Briefcase, 
  GraduationCap, 
  Mic2, 
  FileText, 
  Users, 
  BookOpen,
  Lightbulb,
  MessageSquare
} from "lucide-react";

const useCases = [
  {
    icon: Briefcase,
    title: "Business Meetings",
    description: "Capture every detail from your meetings without taking notes",
    color: "bg-blue-500"
  },
  {
    icon: GraduationCap,
    title: "Lectures & Classes",
    description: "Never miss important information during lectures",
    color: "bg-purple-500"
  },
  {
    icon: Mic2,
    title: "Interviews",
    description: "Focus on the conversation while we handle the transcription",
    color: "bg-green-500"
  },
  {
    icon: FileText,
    title: "Document Dictation",
    description: "Write documents 3x faster by speaking instead of typing",
    color: "bg-orange-500"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share transcripts instantly with your team members",
    color: "bg-pink-500"
  },
  {
    icon: BookOpen,
    title: "Content Creation",
    description: "Create blog posts, scripts, and articles by voice",
    color: "bg-indigo-500"
  },
  {
    icon: Lightbulb,
    title: "Brainstorming",
    description: "Capture creative ideas as they flow naturally",
    color: "bg-yellow-500"
  },
  {
    icon: MessageSquare,
    title: "Voice Memos",
    description: "Quick notes and reminders converted to searchable text",
    color: "bg-teal-500"
  }
];

const UseCases = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="py-20 px-6 bg-[#F5F3EF]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transform Your Workflow
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            VoiceScribe adapts to your needs with specialized use cases for every scenario
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`${useCase.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                <useCase.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
              <p className="text-gray-600 text-sm">{useCase.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
