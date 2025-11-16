import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mic, FileText, Share2, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Mic,
    title: "Speak Naturally",
    description: "Just talk as you normally would",
    image: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=400&h=400&fit=crop"
  },
  {
    icon: FileText,
    title: "AI Transcribes",
    description: "Advanced AI converts speech to text instantly",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=400&fit=crop"
  },
  {
    icon: CheckCircle,
    title: "Review & Edit",
    description: "Quick review and minor edits if needed",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=400&fit=crop"
  },
  {
    icon: Share2,
    title: "Export & Share",
    description: "Download or share your transcript anywhere",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=400&fit=crop"
  }
];

const Workflow = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Four simple steps to transform your voice into perfect text
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#8FD14F] to-transparent" />
              )}

              <div className="relative bg-[#F5F3EF] rounded-2xl p-6 h-full">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#8FD14F] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {index + 1}
                </div>

                <div className="mb-4 rounded-xl overflow-hidden h-48">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-[#8FD14F]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                </div>

                <p className="text-gray-600">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
