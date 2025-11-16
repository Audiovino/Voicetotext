import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const scrollToDemo = () => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 px-6 bg-[#E8F5E9]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=700&fit=crop"
              alt="Experience VoiceScribe"
              className="rounded-3xl shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Experience the Power of VoiceScribe
            </h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#8FD14F] rounded-full mt-2" />
                <p className="text-lg text-gray-700">
                  <strong>Effortless Accuracy:</strong> Advanced AI ensures 95%+ accuracy in transcription
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#8FD14F] rounded-full mt-2" />
                <p className="text-lg text-gray-700">
                  <strong>Multi-Language Support:</strong> Transcribe in over 50 languages
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#8FD14F] rounded-full mt-2" />
                <p className="text-lg text-gray-700">
                  <strong>Smart Formatting:</strong> Automatic punctuation and paragraph breaks
                </p>
              </div>
            </div>

            <Button 
              onClick={scrollToDemo}
              className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-full group"
            >
              Try It Free
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
