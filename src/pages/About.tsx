import { motion } from "framer-motion";
import { Code2, Palette, Database, Wrench, Calendar, Heart, Coffee, Music, Camera, Gamepad2 } from "lucide-react";
import { skills } from "@/lib/index";
import { IMAGES } from "@/assets/images";
import { springPresets, fadeInUp, staggerContainer, staggerItem } from "@/lib/motion";

export default function About() {
  const skillCategories = {
    frontend: skills.filter(s => s.category === 'frontend'),
    backend: skills.filter(s => s.category === 'backend'),
    tools: skills.filter(s => s.category === 'tools'),
    design: skills.filter(s => s.category === 'design'),
  };

  const categoryIcons = {
    frontend: Code2,
    backend: Database,
    tools: Wrench,
    design: Palette,
  };

  const categoryColors = {
    frontend: 'from-primary/20 to-accent/20',
    backend: 'from-chart-1/20 to-chart-2/20',
    tools: 'from-chart-3/20 to-chart-4/20',
    design: 'from-chart-5/20 to-accent/20',
  };

  const experiences = [
    {
      year: '2024 - Present',
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      description: 'Leading development of enterprise web applications using React, Node.js, and cloud technologies. Mentoring junior developers and architecting scalable solutions.',
    },
    {
      year: '2022 - 2024',
      title: 'Full Stack Developer',
      company: 'Digital Solutions Co.',
      description: 'Developed and maintained multiple client projects using modern web technologies. Implemented responsive designs and optimized application performance.',
    },
    {
      year: '2020 - 2022',
      title: 'Frontend Developer',
      company: 'Creative Web Studio',
      description: 'Built interactive user interfaces with React and Vue.js. Collaborated with designers to create pixel-perfect implementations of design mockups.',
    },
    {
      year: '2019 - 2020',
      title: 'Junior Web Developer',
      company: 'StartUp Labs',
      description: 'Started my professional journey building websites with HTML, CSS, and JavaScript. Learned modern frameworks and best practices.',
    },
  ];

  const interests = [
    { icon: Coffee, label: 'Coffee Enthusiast', color: 'text-chart-5' },
    { icon: Music, label: 'Music Production', color: 'text-chart-2' },
    { icon: Camera, label: 'Photography', color: 'text-chart-1' },
    { icon: Gamepad2, label: 'Gaming', color: 'text-accent' },
  ];

  return (
    <div className="min-h-screen">
      <div className="relative h-[60vh] overflow-hidden">
        <motion.img
          src={IMAGES.ABOUT_BG_1}
          alt="About Background"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={springPresets.smooth}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-chart-2 bg-clip-text text-transparent">
              About Mohammad
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Passionate developer crafting digital experiences with code and creativity
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <motion.section
          className="mb-32"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={staggerItem} className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              My Story
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Hello! I'm Mohammad, a full-stack developer with a passion for creating beautiful, functional, and user-centered digital experiences. My journey in web development started in 2019, and since then, I've been constantly learning and evolving with the ever-changing landscape of technology.
              </p>
              <p>
                I specialize in building modern web applications using cutting-edge technologies like React, TypeScript, and Node.js. My approach combines technical expertise with creative problem-solving to deliver solutions that not only work flawlessly but also delight users.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing my knowledge with the developer community. I believe in continuous learning and staying ahead of industry trends to provide the best solutions for every project.
              </p>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          className="mb-32"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={staggerItem}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            Skills & Expertise
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skillCategories).map(([category, categorySkills]) => {
              const Icon = categoryIcons[category as keyof typeof categoryIcons];
              const gradient = categoryColors[category as keyof typeof categoryColors];
              return (
                <motion.div
                  key={category}
                  variants={staggerItem}
                  className="group"
                >
                  <div className={`p-8 rounded-3xl bg-gradient-to-br ${gradient} border border-border/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10`}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-semibold capitalize">
                        {category}
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {categorySkills.map((skill) => (
                        <div key={skill.id}>
                          <div className="flex justify-between mb-2">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ ...springPresets.gentle, delay: 0.2 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          className="mb-32"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={staggerItem}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            Experience Timeline
          </motion.h2>
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-chart-2" />
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="relative pl-20"
                >
                  <div className="absolute left-0 top-0 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
                    <Calendar className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                    <div className="text-sm font-medium text-primary mb-2">
                      {exp.year}
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{exp.title}</h3>
                    <div className="text-accent font-medium mb-3">{exp.company}</div>
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          className="relative overflow-hidden rounded-3xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <img
            src={IMAGES.ABOUT_BG_8}
            alt="Interests Background"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background/80 to-accent/10" />
          <div className="relative p-12 md:p-20">
            <motion.h2
              variants={staggerItem}
              className="text-4xl md:text-5xl font-bold mb-12 text-center"
            >
              Beyond Code
            </motion.h2>
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap justify-center gap-6"
            >
              {interests.map((interest, index) => {
                const Icon = interest.icon;
                return (
                  <motion.div
                    key={index}
                    className="group"
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={springPresets.snappy}
                  >
                    <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                      <div className={`p-2 rounded-lg bg-primary/10 ${interest.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-medium text-lg">{interest.label}</span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
            <motion.div
              variants={staggerItem}
              className="mt-12 text-center"
            >
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <Heart className="w-5 h-5 text-destructive fill-destructive" />
                <span className="text-lg">Passionate about creating amazing digital experiences</span>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}