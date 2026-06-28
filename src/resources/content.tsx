import type {
  About,
  AboutI18n,
  Blog,
  Gallery,
  Home,
  HomeI18n,
  Newsletter,
  NewsletterI18n,
  Person,
  Social,
  Work,
} from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Hoàng ",
  lastName: "Tùng Dương",
  name: "Hoàng Tùng Dương",
  role: "Software Engineer",
  avatar: "/images/avatar.png",
  email: "hoangduong072001@gmail.com",
  location: "Asia/Bangkok",
  address: "Xuân Đỉnh, Bắc Từ Liêm, Hà Nội",
  phone: "0981816800",
  languages: ["Vietnamese", "English"],
};

const newsletterI18n: NewsletterI18n = {
  vi: {
    display: true,
    eyebrow: "Năng lực kỹ thuật",
    title: <>Kỹ năng & Chuyên môn</>,
    description:
      "Tổng quan về kỹ năng kỹ thuật và chuyên môn của tôi trong các lĩnh vực phát triển phần mềm, thiết kế giao diện và tối ưu quy trình làm việc.",
    skillGroups: [
      {
        title: "Frontend",
        skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Responsive UI"],
      },
      {
        title: "Mobile",
        skills: ["Flutter", "Dart", "Provider", "Android Java", "Mobile UX"],
      },
      {
        title: "Backend",
        skills: ["Java", "Spring Boot", "RESTful API", "JWT", "WebSocket"],
      },
      {
        title: "Database & Tools",
        skills: ["PostgreSQL", "Firebase", "Supabase", "Git", "Figma"],
      },
      {
        title: "AI Agent & Workflow",
        skills: ["AI Agent", "Vibe Coding", "Codex", "Antigravity", "Prompt Engineering"],
      },
    ],
  },
  en: {
    display: true,
    eyebrow: "Technical Proficiency",
    title: <>Skills & Expertise</>,
    description:
      "A comprehensive overview of my technical skills and expertise in various areas of software development, interface design, and workflow optimization.",
    skillGroups: [
      {
        title: "Frontend",
        skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Responsive UI"],
      },
      {
        title: "Mobile",
        skills: ["Flutter", "Dart", "Provider", "Android Java", "Mobile UX"],
      },
      {
        title: "Backend",
        skills: ["Java", "Spring Boot", "RESTful API", "JWT", "WebSocket"],
      },
      {
        title: "Database & Tools",
        skills: ["PostgreSQL", "Firebase", "Supabase", "Git", "Figma"],
      },
      {
        title: "AI Agent & Workflow",
        skills: ["AI Agent", "Vibe Coding", "Codex", "Antigravity", "Prompt Engineering"],
      },
    ],
  },
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /src/resources/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/hoangduong0701",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const homeShared = {
  path: "/",
  image: "/images/og/home.jpg",
  featured: {
    display: true,
    href: "https://zalo.me/0914574187",
  },
};

const homeI18n: HomeI18n = {
  vi: {
    ...homeShared,
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Hoàng Tùng Dương</>,
  featured: {
      ...homeShared.featured,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Liên hệ</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Zalo
        </Text>
      </Row>
    ),
  },
  subline: (
    <>
      Xin chào! Tôi là một{" "}
      <Text as="span" size="xl" weight="strong">
        Lập trình viên Fullstack 
      </Text>
      , Xây dựng MobileApp và Website tương thích bằng Flutter, React và phát triển dịch vụ backend bằng Java/Spring Boot. <br /> Tôi có niềm đam mê thiết kế các giải pháp tinh gọn mang lại trải nghiệm người dùng tối ưu 
    </>
  ),
  },
  en: {
    ...homeShared,
    label: "Home",
    title: `${person.name}'s Portfolio`,
    description: `Portfolio website showcasing my work as a ${person.role}`,
    headline: <>Hoang Tung Duong</>,
    featured: {
      ...homeShared.featured,
      title: (
        <Row gap="12" vertical="center">
          <strong className="ml-4">Contact</strong>{" "}
          <Line background="brand-alpha-strong" vert height="20" />
          <Text marginRight="4" onBackground="brand-medium">
            Zalo
          </Text>
        </Row>
      ),
    },
    subline: (
      <>
        Hi! I am a{" "}
        <Text as="span" size="xl" weight="strong">
          Fullstack Developer
        </Text>
        , building responsive mobile apps and websites with Flutter and React, and backend services
        with Java/Spring Boot. <br /> I enjoy designing lean, practical solutions that create a
        better user experience.
      </>
    ),
  },
};

const newsletter: Newsletter = newsletterI18n.vi;
const home: Home = homeI18n.vi;

const aboutShared = {
  path: "/about",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
};

const aboutI18n: AboutI18n = {
  vi: {
    ...aboutShared,
    label: "Giới thiệu",
    title: `Giới thiệu – ${person.name}`,
    description: `Thông tin về ${person.name}, Kỹ sư phần mềm tại ${person.address}`,
    intro: {
      display: true,
      title: "Giới thiệu",
      description:
        "Tôi là một kỹ sư phần mềm yêu thích xây dựng những sản phẩm công nghệ thực tế, từ mobile app, backend đến web application. Tôi biến ý tưởng thành trải nghiệm mượt mà, tối ưu và hiện đại, luôn học hỏi nhanh, tự nghiên cứu tốt và không ngại thử thách. Mục tiêu của tôi là tạo ra sản phẩm có giá trị thật cho người dùng.",
    },
    work: {
      display: true, // set to false to hide this section
      title: "Kinh nghiệm làm việc",
      experiences: [
        {
          company: "SLM INVESTMENT.,JSC",
          timeframe: "03/2025 - 05/2026",
          role: "Fullstack Developer",
          achievements: [
            "Phân tích yêu cầu nghiệp vụ và đề xuất kiến trúc backend phù hợp cho các sản phẩm quản lý trong lĩnh vực năng lượng mặt trời.",
            "Thiết kế và phát triển hệ thống RESTful API, phục vụ các luồng quản lý sản phẩm, khách hàng, hợp đồng, bảo hành và báo giá điện mặt trời.",
            "Lập trình ứng dụng mobile và website theo thiết kế Figma, đảm bảo giao diện nhất quán, dễ sử dụng và đáp ứng đúng nhu cầu vận hành của công ty.",
          ],
          images: [],
        },
      ],
    },
    studies: {
      display: true, // set to false to hide this section
      title: "Học vấn",
      institutions: [
        {
          name: "Trường Công nghệ thông tin và Truyền thông Thái Nguyên",
          description: "Chuyên ngành Kỹ thuật phần mềm. GPA: 3.2.",
        },
      ],
    },
    technical: {
      display: true, // set to false to hide this section
      title: "Dự án",
      skills: [
        {
          title: "Phát triển ứng dụng Mobile",
          description:
            "Xây dựng ứng dụng Flutter đa nền tảng với Provider, quản lý phiên đăng nhập, phân quyền theo vai trò, điều hướng nhiều luồng nghiệp vụ, xử lý offline/timeout và tích hợp nội dung media như HTML, YouTube video.",
          tags: [
            {
              name: "Flutter",
              icon: "flutter",
            },
            {
              name: "Dart",
              icon: "dart",
            },
            {
              name: "Provider",
            },
            {
              name: "SharedPreferences",
            },
          ],
          images: [
            {
              src: "/images/projects/project-02/solarmax1.png",
              alt: "Solar Max app screen",
              width: 16,
              height: 9,
            },
            {
              src: "/images/projects/project-02/solarmax2.png",
              alt: "Solar Max quotation screen",
              width: 16,
              height: 9,
            },
          ],
        },
        {
          title: "Frontend Web",
          description:
            "Phát triển giao diện web bằng React, TypeScript, Vite và Tailwind CSS; tổ chức component tái sử dụng, routing, responsive UI, tích hợp API sản phẩm, combo, thiết bị và nội dung tư vấn.",
          tags: [
            {
              name: "React",
              icon: "react",
            },
            {
              name: "TypeScript",
              icon: "typescript",
            },
            {
              name: "Vite",
              icon: "vite",
            },
            {
              name: "Tailwind CSS",
              icon: "tailwind",
            },
          ],
          images: [
            {
              src: "/images/projects/project-02/websolar1.png",
              alt: "SolarMax website screen",
              width: 16,
              height: 9,
            },
            {
              src: "/images/projects/project-02/qrnhanh1.png",
              alt: "Quick QR generator screen",
              width: 16,
              height: 9,
            },
          ],
        },
        {
          title: "Backend và API",
          description:
            "Thiết kế REST API với Java/Spring Boot, JWT authentication, phân quyền theo vai trò, validation, DTO/mapper, quản lý dữ liệu PostgreSQL và tích hợp WebSocket/STOMP cho cập nhật realtime.",
          tags: [
            {
              name: "Java",
              icon: "java",
            },
            {
              name: "Spring Boot",
              icon: "springboot",
            },
            {
              name: "PostgreSQL",
              icon: "postgresql",
            },
            {
              name: "JWT",
            },
            {
              name: "WebSocket",
            },
          ],
          images: [
            {
              src: "/images/projects/project-02/cuuho1.png",
              alt: "Emergency rescue system screen",
              width: 16,
              height: 9,
            },
          ],
        },
        {
          title: "Tích hợp dữ liệu và quy trình nghiệp vụ",
          description:
            "Có kinh nghiệm xây dựng các luồng nghiệp vụ nhiều bước như tạo báo giá điện mặt trời, theo dõi hợp đồng/bảo hành, quản lý khách hàng giới thiệu, điều phối phiếu cứu hộ và xử lý trạng thái xuyên suốt giữa mobile, web và backend.",
          tags: [
            {
              name: "REST API",
            },
            {
              name: "Role-Based Access",
            },
            {
              name: "Realtime",
            },
            {
              name: "Media Upload",
            },
          ],
          images: [],
        },
      ],
    },
  },
  en: {
    ...aboutShared,
    label: "About",
    title: `About – ${person.name}`,
    description: `Meet ${person.name}, ${person.role} from ${person.address}`,
    intro: {
      display: true,
      title: "Introduction",
      description:
        "I am a software engineer who enjoys building practical technology products, from mobile apps and backend systems to web applications. I turn ideas into smooth, optimized, modern experiences, learn quickly, research independently, and welcome challenging problems. I always aim to create products with real value for users.",
    },
    work: {
      display: true, // set to false to hide this section
      title: "Work Experience",
      experiences: [
        {
          company: "SLM INVESTMENT.,JSC",
          timeframe: "03/2025 - 05/2026",
          role: "Fullstack Developer",
          achievements: [
            "Analyzed business requirements and proposed a suitable backend architecture for solar energy management products.",
            "Designed and developed RESTful APIs for product management, customer management, contracts, warranties, and solar quotation workflows.",
            "Built mobile app and website interfaces from Figma designs, ensuring consistent UI, smooth usability, and alignment with company operations.",
          ],
          images: [],
        },
      ],
    },
    studies: {
      display: true, // set to false to hide this section
      title: "Education",
      institutions: [
        {
          name: "Thai Nguyen University of Information and Communication Technology",
          description: "Major: Software Engineering. GPA: 3.2.",
        },
      ],
    },
    technical: {
      display: true, // set to false to hide this section
      title: "Projects",
      skills: [
        {
          title: "Mobile App Development",
          description:
            "Build cross-platform Flutter applications with Provider, local session handling, role-based navigation, multi-step business flows, offline/timeout handling, and media content integrations such as HTML and YouTube video.",
          tags: [
            {
              name: "Flutter",
              icon: "flutter",
            },
            {
              name: "Dart",
              icon: "dart",
            },
            {
              name: "Provider",
            },
            {
              name: "SharedPreferences",
            },
          ],
          images: [
            {
              src: "/images/projects/project-02/solarmax1.png",
              alt: "Solar Max app screen",
              width: 16,
              height: 9,
            },
            {
              src: "/images/projects/project-02/solarmax2.png",
              alt: "Solar Max quotation screen",
              width: 16,
              height: 9,
            },
          ],
        },
        {
          title: "Frontend Web",
          description:
            "Develop web interfaces with React, TypeScript, Vite, and Tailwind CSS; organize reusable components, routing, responsive UI, and API-driven product, combo, device, and content pages.",
          tags: [
            {
              name: "React",
              icon: "react",
            },
            {
              name: "TypeScript",
              icon: "typescript",
            },
            {
              name: "Vite",
              icon: "vite",
            },
            {
              name: "Tailwind CSS",
              icon: "tailwind",
            },
          ],
          images: [
            {
              src: "/images/projects/project-02/websolar1.png",
              alt: "SolarMax website screen",
              width: 16,
              height: 9,
            },
            {
              src: "/images/projects/project-02/qrnhanh1.png",
              alt: "Quick QR generator screen",
              width: 16,
              height: 9,
            },
          ],
        },
        {
          title: "Backend and API",
          description:
            "Design REST APIs with Java/Spring Boot, JWT authentication, role-based authorization, validation, DTO/mapper layers, PostgreSQL data management, and WebSocket/STOMP for real-time updates.",
          tags: [
            {
              name: "Java",
              icon: "java",
            },
            {
              name: "Spring Boot",
              icon: "springboot",
            },
            {
              name: "PostgreSQL",
              icon: "postgresql",
            },
            {
              name: "JWT",
            },
            {
              name: "WebSocket",
            },
          ],
          images: [
            {
              src: "/images/projects/project-02/cuuho1.png",
              alt: "Emergency rescue system screen",
              width: 16,
              height: 9,
            },
          ],
        },
        {
          title: "Data Integration and Business Workflows",
          description:
            "Experienced in implementing multi-step workflows such as solar quotation creation, contract/warranty tracking, referred customer management, rescue ticket dispatching, and consistent state handling across mobile, web, and backend systems.",
          tags: [
            {
              name: "REST API",
            },
            {
              name: "Role-Based Access",
            },
            {
              name: "Realtime",
            },
            {
              name: "Media Upload",
            },
          ],
          images: [],
        },
      ],
    },
  },
};

const about: About = aboutI18n.vi;

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export {
  person,
  social,
  newsletter,
  newsletterI18n,
  home,
  homeI18n,
  about,
  aboutI18n,
  blog,
  work,
  gallery,
};
