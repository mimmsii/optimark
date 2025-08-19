import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const Button = ({ text, link }) => {
  return (
    <Link to={link}>
      <button className="px-6 py-2 bg-gray-700 text-gray-200 font-semibold rounded-lg transition duration-300 hover:bg-orange-700">
        {text}
      </button>
    </Link>
  );
};

Button.propTypes = {
  text: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

export default Button;
