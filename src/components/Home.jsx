import Header from "./Header";
import About from "./About";
import Skills from "./Skills";

function Home() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python"
  ];

  return (
    <>
      <Header
        name="Jiya Bhayani"
        themeColor="#4CAF50"
      />

      <About />

      <Skills skillList={skills} />
    </>
  );
}

export default Home;