import { motion } from "framer-motion";
import servicesImg from "../assets/services.jpg";
import aboutImg from "../assets/about.jpg";
import contactImg from "../assets/contact.jpg";
import Button from "../components/Button";
import PropTypes from "prop-types";



const placeholderImage = "https://placehold.co/500x350";

const Section = ({ id, title, text, imgSrc, reverse, buttons }) => {
  return (
    <section
      id={id}
      className={`h-[65vh] w-11/12 flex flex-col md:flex-row ${reverse ? "md:flex-row-reverse" : ""} items-center bg-gray-900 rounded-xl my-8 p-6`}
    >
      <div className="md:w-1/2 w-full flex justify-center">
        <motion.img
          src={imgSrc || placeholderImage}
          alt={title}
          className="w-full h-94 object-cover rounded-lg"
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
      </div>
      <div className="md:w-1/2 w-full flex flex-col items-center text-center p-4">
        <motion.h2
          className="text-3xl text-gray-200 font-bold uppercase"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {title}
        </motion.h2>
        <p className="text-lg text-gray-200 mt-4 p-4">{text}</p>

        {/* Rendera knappar */}
        {buttons && (
          <div className="mt-6 flex space-x-4">
            {buttons.map((button, index) => (
              <Button key={index} text={button.text} link={button.link} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

Section.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  imgSrc: PropTypes.string,
  reverse: PropTypes.bool,
  buttons: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
    })
  ),
};

const Main = () => {
  return (
    <main className="flex flex-col items-center w-full">
      <Section
        id="services"
        title="Våra tjänster"
        text="Vi erbjuder grävning, schaktning och andra markarbeten. 
        Vi erbjuder grävning, schaktning och andra markarbeten
        Vi erbjuder grävning, schaktning och andra markarbeten
        Vi erbjuder grävning, schaktning och andra markarbeten."
        imgSrc={servicesImg}
        reverse={false}
        buttons={[
          { text: "Företagstjänster", link: "/company-services" },
          { text: "Privattjänster", link: "/private-services" }
        ]}
      />
      <Section
        id="about"
        title="Om oss"
        text="Vi är ett erfaret team inom markentreprenad.
        Vi är ett erfaret team inom markentreprenad.
        Vi är ett erfaret team inom markentreprenad.
        Vi är ett erfaret team inom markentreprenad."
        imgSrc={aboutImg}
        reverse={true}
        buttons={[{ text: "Läs mer", link: "/about" }]}
      />
      <Section
        id="contact"
        title="Kontakta oss"
        text="Hör av dig via telefon eller e-post.
        Hör av dig via telefon eller e-post
        Hör av dig via telefon eller e-post
        Hör av dig via telefon eller e-post"
        imgSrc={contactImg}
        reverse={false}
        buttons={[{ text: "Kontakta oss", link: "/contact" }]}
      />
    </main>
  );
};

export default Main;