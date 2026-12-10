import type { FC } from "react";
import {
  SiDocker,
  SiGit,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiSass,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
  SiGo,
  SiBun,
  SiPython,
  SiSharp,
  SiVercel,
  SiRider,
  SiUnity,
  SiSteam,
  SiRust,
  SiCloudflare,
} from "@icons-pack/react-simple-icons";
import { Code2 } from "lucide-react";

type Skill = {
  name: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export const Skills: FC = () => {
  const categories: { title: string; items: Skill[] }[] = [
    {
      title: "Games",
      items: [
        { name: "Unity", Icon: SiUnity },
        { name: "C#", Icon: SiSharp },
        { name: "Steamworks", Icon: SiSteam },
      ],
    },
    {
      title: "Languages",
      items: [
        { name: "C#", Icon: SiSharp },
        { name: "TypeScript", Icon: SiTypescript },
        { name: "JavaScript", Icon: SiJavascript },
        { name: "Python", Icon: SiPython },
        { name: "Go", Icon: SiGo },
        { name: "Rust", Icon: SiRust },
      ],
    },
    {
      title: "Frontend",
      items: [
        { name: "React", Icon: SiReact },
        { name: "Next.js", Icon: SiNextdotjs },
        { name: "Vue.js", Icon: SiVuedotjs },
        { name: "Tailwind CSS", Icon: SiTailwindcss },
        { name: "Sass", Icon: SiSass },
      ],
    },
    {
      title: "Backend & Runtimes",
      items: [
        { name: "Node.js", Icon: SiNodedotjs },
        { name: "Bun", Icon: SiBun },
      ],
    },
    {
      title: "Cloud & DevOps",
      items: [
        { name: "Cloudflare Workers", Icon: SiCloudflare },
        { name: "Vercel", Icon: SiVercel },
        { name: "Docker", Icon: SiDocker },
        { name: "Git", Icon: SiGit },
      ],
    },
    {
      title: "Tools",
      items: [
        { name: "VS Code", Icon: Code2 },
        { name: "Rider", Icon: SiRider },
      ],
    },
  ];

  return (
    <section id="skills">
      <div className="wrap section-y">
        <h2 className="t-section">Skills</h2>

        <dl className="mt-10 border-t hairline">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="grid gap-3 border-b hairline py-6 md:grid-cols-[14rem_1fr] md:gap-10"
            >
              <dt className="lexend text-base font-semibold text-foreground">
                {cat.title}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {cat.items.map(({ name, Icon }) => (
                    <li
                      key={name}
                      className="lexend flex items-center gap-2 rounded-full border border-foreground/20 px-3.5 py-1.5 text-sm text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground hover:text-background motion-reduce:transition-none"
                    >
                      <Icon aria-hidden className="h-4 w-4" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
