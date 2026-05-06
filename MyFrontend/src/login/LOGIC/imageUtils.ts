import loginImage1 from "../../assets/login_image1.jpg";
import loginImage2 from "../../assets/login_image2.jpg";
import loginImage3 from "../../assets/login_image3.jpg";
import loginImage4 from "../../assets/login_image4.jpg";

export const getRandomLoginImage = (): string => {
  const images = [loginImage1, loginImage2, loginImage3, loginImage4];
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
};
