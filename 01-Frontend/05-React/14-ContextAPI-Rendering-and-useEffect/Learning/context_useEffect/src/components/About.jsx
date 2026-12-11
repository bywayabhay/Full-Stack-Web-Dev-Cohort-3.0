import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log(`About timer #${intervalId} tick.`);
    }, 1000);

    // React calls this cleanup when About unmounts.
    return () => clearInterval(intervalId);
  }, []);

  return <h2 className="mt-4 text-lg font-semibold">About</h2>;
};

export default About;
