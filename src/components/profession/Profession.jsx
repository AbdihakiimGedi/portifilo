import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "Developing & implementing web applications",
    description:
      "I design intuitive and enjoyable digital experiences by understanding user needs, conducting research, and crafting wireframes and prototypes that enhance usability. Alongside design, I develop and implement robust systems and applications using different programming languages. With hands-on project experience, I turn ideas into reliable, real-world solutions that deliver both beauty and functionality.y.",
  },
  {
    id: 2,
    title: "User Interface (UI)",
    description:
      "I craft visually appealing and consistent interfaces, focusing on layout, color, and typography to ensure a seamless and engaging user journey.",
  },
  {
    id: 3,
    title: "App development",
    description:
      "I build responsive and high-performance apps using modern technologies like flutter ,firebase, ensuring accessibility, scalability, and maintainability.",
  },
];

const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">What I do?</p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            I specialize in designing meaningful user experiences, crafting engaging interfaces, and building robust web and mobile applications that deliver real value. From creating intuitive UI designs to implementing scalable systems and well-structured databases, I work across different technologies to
             turn ideas into reliable,
              user-focused digital solutions.
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
          My approach blends creativity with strong technical expertise to design and develop scalable systems and applications that solve real problems. By building complex, real-world solutions, I continuously gain hands-on experience while delivering products
           that are both 
           visually appealing and highly functional for users.
          </p>
        </div>
        <a
          href="#!"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          Say Hello!
        </a>
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
