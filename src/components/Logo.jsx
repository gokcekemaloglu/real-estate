import { useTheme } from "../context/ThemeContext";
import logoLight from "../assets/logo/logo-light.svg";
import logoDark from "../assets/logo/logo-dark.svg";

const Logo = ({className = "h-10"}) => {
  const { isDarkMode } = useTheme();

  return (
    <img
      src={isDarkMode ? logoDark : logoLight}
      alt="Görkem Emlak Logo"
      className={`w-auto ${className}`}
    />
  )
}

export default Logo