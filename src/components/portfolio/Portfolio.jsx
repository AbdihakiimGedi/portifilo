import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/card-1.png";
import card2 from "../../assets/images/portfolio-images/card-2.png";
import card3 from "../../assets/images/portfolio-images/card-3.png";
import card4 from "../../assets/images/portfolio-images/card-4.png";
import card5 from "../../assets/images/portfolio-images/card-5.png";
import card6 from "../../assets/images/portfolio-images/card-6.png";

const projectData = [
  {
    id: 1,
    image: card1,
    category: "Python &React",
    title: "Rent-management-system",
    description:
      "Rent Management System is a platform built for managing rental properties efficiently. I developed it using Python, Flask, MySQL, React, and Tailwind CSS. The project is available on my GitHub and demonstrates real-world business functionality..",
    link: "#!",
  },
  {
    id: 2,
    image: card2,
    category: "Spring boot and react and postgrase",
    title: "E-LearningSystem- ",
    description:
      "E-learning is a platform built for Education efficiently. I developed it using SpringBootn, React, MySQL,  and Tailwind CSS. The project is available on my GitHub ..",
    link: "#!",
  },
  {
    id: 3,
    image: card3,
    category: "React& Nodejs &Postgrase",
    title: "Ocean Beuty",
    description:
      "Ocean Beuty System is a platform built for managing bussines efficiently. I developed it using Nodejs,  Postgrase, React, and Tailwind CSS. The project is available on my GitHub and demonstrates real-world business functionality..",
    link: "#!",
  },
  {
    id: 4,
    image: card4,
    category: "C# & Sql",
    title: "Pharmacy-Management-System",
    description:
      "Pharmacy Management System is a platform built for managing Pharmacies efficiently. I developed it using C#,  SQLL. The project is available on my GitHub and demonstrates real-world business functionality..",
    link: "#!",
  },
  {
    id: 5,
    image: card5,
    category: "Php & Mysql",
    title: "loan-management-system-php ",
    description:
      "Loan Management System is a platform built for managing loans efficiently. I developed it using Php , MySQL, Boostrap. The project is available on my GitHub and demonstrates real-world business functionality..",
    link: "#!",
  },
  {
    id: 6,
    image: card6,
    category: "Php &Mysql",
    title: "dynamic-php-",
    description:
      "Dynamic age is a pagem built for doing dynamic cruid operations efficiently. I developed it using Php, MySQL, Boostrap,  The project is available on my GitHub. ..",
    link: "#!",
  },
];

const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title ">Projects</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            Here's a selection of my recent work, showcasing my skills in
            creating user-centric and visually appealing interfaces.
          </p>
        </div>
      </div>
      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <a
          href="https://github.com/AbdihakiimGedi?tab=repositories"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          More Project
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
