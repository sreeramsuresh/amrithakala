import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import {
  HeroSection,
  HeroContent,
  HeroContentWrapper,
  HeroTitle,
  HeroDescription,
  HeroButtonGroup,
  PrimaryButton,
  SecondaryButton,
  HeroImage,
} from "./Home.styles";
import homeBgImage from "../../assets/images/homeBgImage.png";
import mobileBgImage from "../../assets/images/mobile-bg.png";
import heroInstrument from "../../assets/images/heroInstrument.png";

const Home = () => {
  const { t } = useTranslation();

  return (
    <HeroSection
      sx={(theme) => ({
        "&::before": {
          backgroundImage: `url(${homeBgImage})`,
          [theme.breakpoints.down("sm")]: {
            backgroundImage: `url(${mobileBgImage})`,
          },
        },
      })}
    >
      <HeroContent>
        <HeroTitle>{t("home.title")}</HeroTitle>
        <HeroContentWrapper>
          <Box sx={{ flex: 1 }}>
            <HeroDescription>{t("home.description")}</HeroDescription>
            <HeroButtonGroup>
              <PrimaryButton component={Link} to="/bookings">
                {t("home.bookNow")}
              </PrimaryButton>
              <SecondaryButton component={Link} to="/about-us">
                {t("home.aboutUs")}
              </SecondaryButton>
            </HeroButtonGroup>
          </Box>
          <HeroImage src={heroInstrument} alt="Traditional instrument" />
        </HeroContentWrapper>
      </HeroContent>
    </HeroSection>
  );
};

export default Home;
