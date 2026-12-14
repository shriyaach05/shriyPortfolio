import "./Footer.css";
import { socials } from "../data/socials";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <ul className="footer-links">
        {socials.map((social) => (
          <li key={social.label}>
            <a href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="footer-copy">© {year} Shriya Acharya. Built with React + TypeScript.</p>
    </footer>
  );
}

export default Footer;