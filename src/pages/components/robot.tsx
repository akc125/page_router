import Lottie from "lottie-react";
import myraAnimation from "@/public/animations/myra.json";

const MyraAI = () => {
  return (
    <div className="fixed bottom-10 right-10 w-24 h-24 cursor-pointer">
      <Lottie animationData={myraAnimation} loop={true} />
    </div>
  );
};

export default MyraAI;
