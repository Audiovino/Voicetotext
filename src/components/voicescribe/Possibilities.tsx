import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Possibilities = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="py-20 px-6 bg-[#C8E6C9]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Unlock New Possibilities
            </h2>
            
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              VoiceScribe isn't just a transcription tool—it's your productivity partner. 
              Whether you're a journalist conducting interviews, a student attending lectures, 
              or a professional in back-to-back meetings, we've got you covered.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Our intelligent system learns from your speaking patterns, adapts to your 
              vocabulary, and delivers increasingly accurate results over time. It's like 
              having a personal assistant who knows exactly how you communicate.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=700&fit=crop"
              alt="Team collaboration"
              className="rounded-3xl shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Possibilities;
