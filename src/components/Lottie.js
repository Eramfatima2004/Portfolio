import dynamic from "next/dynamic";
import PropTypes from "prop-types";

const ReactLottie = dynamic(
  () => import("lottie-react").then((mod) => mod.default),
  { ssr: false }
);

// ------------------------------------------------

export default function Lottie({ animationDataFile }) {
  return (
    <ReactLottie
      animationData={animationDataFile}
      loop={true}
    />
  );
}

// ------------------------------------------------

Lottie.propTypes = {
  animationDataFile: PropTypes.object,
};