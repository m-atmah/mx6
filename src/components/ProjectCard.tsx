import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Project } from "@/lib/index";
import { springPresets, hoverLift } from "@/lib/motion";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
      className="group relative overflow-hidden rounded-3xl bg-card border border-border/50 transition-all duration-300"
      style={{
        boxShadow: "0 8px 30px -6px color-mix(in srgb, var(--primary) 15%, transparent)",
      }}
    >
      <div className="relative aspect-video overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={springPresets.gentle}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        
        <div className="absolute top-4 right-4 flex gap-2">
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-primary/90 backdrop-blur-sm text-primary-foreground hover:bg-primary transition-colors"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              transition={springPresets.snappy}
              style={{
                boxShadow: "0 4px 12px color-mix(in srgb, var(--primary) 35%, transparent), inset 0 1px 0 rgba(255,255,255, 0.1), inset 0 -1px 0 rgba(0,0,0, 0.1)",
              }}
            >
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          )}
          {project.codeUrl && (
            <motion.a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-secondary/90 backdrop-blur-sm text-secondary-foreground hover:bg-secondary transition-colors"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              transition={springPresets.snappy}
              style={{
                boxShadow: "0 4px 12px color-mix(in srgb, var(--secondary) 35%, transparent), inset 0 1px 0 rgba(255,255,255, 0.1), inset 0 -1px 0 rgba(0,0,0, 0.1)",
              }}
            >
              <Github className="w-4 h-4" />
            </motion.a>
          )}
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <motion.h3
            className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
          >
            {project.title}
          </motion.h3>
          <motion.p
            className="text-muted-foreground leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...springPresets.gentle, delay: 0.1 }}
          >
            {project.description}
          </motion.p>
        </div>

        <motion.div
          className="flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springPresets.gentle, delay: 0.2 }}
        >
          {project.tags.map((tag, index) => (
            <motion.span
              key={tag}
              className="px-3 py-1.5 rounded-lg bg-accent/20 text-accent-foreground text-sm font-medium border border-accent/30"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                ...springPresets.snappy,
                delay: 0.3 + index * 0.05,
              }}
              whileHover={{
                scale: 1.05,
                backgroundColor: "color-mix(in srgb, var(--accent) 30%, transparent)",
              }}
              style={{
                boxShadow: "0 2px 8px color-mix(in srgb, var(--accent) 20%, transparent)",
              }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          className="pt-4 border-t border-border/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...springPresets.gentle, delay: 0.4 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
            {project.category}
          </span>
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={springPresets.snappy}
        style={{
          background: "linear-gradient(135deg, color-mix(in srgb, var(--primary) 5%, transparent) 0%, transparent 50%)",
          boxShadow: "inset 0 0 60px color-mix(in srgb, var(--primary) 10%, transparent)",
        }}
      />
    </motion.article>
  );
}
