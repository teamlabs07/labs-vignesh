import { useCourseModules } from "../../hooks/useCourseModule"; // Updated version
import { motion } from "framer-motion";
import { useState } from "react";
import { FaDownload } from "react-icons/fa";

interface CourseModulesProps {
  courseId: string;
}

const CourseModules = ({ courseId }: CourseModulesProps) => {
  const { modules, loading } = useCourseModules(courseId);
  const [activeModule, setActiveModule] = useState(-1);

  if (loading) return <p className="text-white text-center">Loading modules...</p>;

  return (
    <div className="space-y-6">
      {modules.map((module, index) => (
        <motion.div
          key={module.id}
          className="module-item bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          <div
            className="p-6 cursor-pointer"
            onClick={() => setActiveModule(activeModule === index ? -1 : index)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bebas text-lg">
                    {index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bebas text-white">
                    {module.title}
                  </h3>
                  <p className="text-gray-400 font-montserrat">
                    {module.duration || "Video lessons"}
                  </p>
                </div>
              </div>
              <motion.div
                animate={{ rotate: activeModule === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-white"
              >
                ▼
              </motion.div>
            </div>
          </div>

          {activeModule === index && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-white/10"
            >
              <div className="p-6 space-y-4">
                {module.lessons.map((lesson: any) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between py-2"
                  >
                    <span className="text-gray-300 font-montserrat">
                      {lesson.title}
                    </span>
                    <span className="text-gray-400 font-montserrat text-sm">
                      {lesson.duration}
                    </span>
                  </div>
                ))}
                {module.worksheet && (
                  <div className="mt-6 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                    <div className="flex items-center gap-3">
                      <FaDownload className="text-blue-400" />
                      <span className="text-blue-400 font-montserrat font-semibold">
                        {module.worksheet}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default CourseModules;
