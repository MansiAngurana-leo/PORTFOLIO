import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ProjectCard = ({ project }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }
    }
  };

  return (
    <motion.article
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="card group hover:shadow-xl transition-all duration-500"
    >
      <div className="relative overflow-hidden">
        <div className="h-64 overflow-hidden">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="absolute top-4 left-4 flex gap-2">
          {project.tags.map((tag, index) => (
            <span 
              key={index}
              className="text-xs font-medium py-1 px-2 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary-500 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-neutral-600 dark:text-neutral-400 mb-4">{project.description}</p>
        <motion.a 
          href="#"
          className="inline-flex items-center text-primary-500 font-medium"
          whileHover={{ x: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          View Project
          <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </motion.a>
      </div>
    </motion.article>
  );
};

export default ProjectCard;