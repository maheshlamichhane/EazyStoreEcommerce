import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faHeart} from "@fortawesome/free-solid-svg-icons";
import "./Footer.css";

const Footer = () => {
    return(
        <footer className="footer">
            Built with 
            <FontAwesomeIcon 
            icon = {faHeart}
            className="footer-icon" 
            aria-hidden="true"
            />
            by 
            <a href="https://www.eazybytes.com" target="_blank" rel="noreferrer">
            eazybytes
            </a>
        </footer>
    );
}
export default Footer;