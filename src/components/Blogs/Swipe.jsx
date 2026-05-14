

import PropTypes from "prop-types";


const arrowPropTypes = {
  className: PropTypes.string,
  style: PropTypes.object,
  onClick: PropTypes.func,
};

const arrowDefaultProps = {
  className: "",
  style: {},
  onClick: undefined,
};

function SampleNextArrow({ className, style, onClick }) {
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "red" }}
      onClick={onClick}
    />
  );
}
SampleNextArrow.propTypes = arrowPropTypes;
SampleNextArrow.defaultProps = arrowDefaultProps;

function SamplePrevArrow({ className, style, onClick }) {
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "green" }}
      onClick={onClick}
    />
  );
}
SamplePrevArrow.propTypes = arrowPropTypes;
SamplePrevArrow.defaultProps = arrowDefaultProps;

const Swipe = () => {
  // ... rest of your component unchanged
};

export default Swipe;