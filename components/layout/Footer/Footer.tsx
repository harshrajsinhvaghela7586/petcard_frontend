import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa6";
import styles from "./Footer.module.css";
import { Instagram } from "lucide-react";

const exploreLinks = [
  ["How It Works", "/how-it-works"],
  ["Features", "/features"],
  ["About Us", "/about"],
  ["Blogs", "/blogs"],
  ["Download App", "#download-app"],
] as const;

const petWorldLinks = [

  ["FAQ", "/faq"],
  ["Contact Us", "/contact"],
] as const;

const legalLinks = [
  ["Privacy Policy", "/privacy"],
  ["Terms & Conditions", "/terms"],
  ["Delete Account", "/delete-account"],

] as const;

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>

          {/* Brand */}
          <div className={styles.footerBrandColumn}>
            <Link
              href="/"
              className={styles.footerBrand}
              aria-label="PetCard home"
            >
              <Image
                src="/images/brand/dog.png"
                alt="PetCard"
                width={58}
                height={58}
                className={styles.footerDogLogo}
              />

              <div className={styles.footerBrandText}>
                <div className={styles.footerBrandName}>
                  <span className={styles.footerPet}>PET</span>
                  <span className={styles.footerCard}>CARD</span>
                </div>

                <div className={styles.footerTagline}>
                  WORLD&apos;S FIRST AI-ENABLED PET ID
                </div>
              </div>
            </Link>

            <p className={styles.footerDescription}>
              Care today. Stronger bond tomorrow. PET CARD brings identity,
              care, health, memories and rewards into one playful pet world.
            </p>

            <div className={styles.footerSocials}>

              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/petcard.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={`${styles.socialLink} ${styles.instagram}`}
              >
                <Instagram size={20} />
              </a>

              {/* FACEBOOK */}
              <a
                href="https://www.facebook.com/profile.php?id=61592409427533"
                target="_blank"
                aria-label="Facebook"
                className={`${styles.socialLink} ${styles.facebook}`}
              >
                <FaFacebookF />
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/company/petcardin/"
                 target="_blank"
                aria-label="LinkedIn"
                className={`${styles.socialLink} ${styles.linkedin}`}
              >
                <FaLinkedinIn />
              </a>

            </div>
          </div>

          {/* Explore */}
          <FooterColumn title="Explore" links={exploreLinks} showArrow />

          {/* Pet World */}
          <FooterColumn title="Support" links={petWorldLinks} />

          {/* Legal */}
          <FooterColumn title="Legal" links={legalLinks} />
        </div>
        <img
          src="/images/footer.png"
          alt=""
          className={styles.footerPets}
        />
        {/* Copyright */}
        <div className={styles.copyright}>
          <span className={styles.copyLeft}>
            Made for every little paw
            <img
              className={styles.copyImage}
              src="/images/paw-white.png"
              alt=""
              width={20}
              height={20}
            />
          </span>
          <span className={styles.copyCenter}>
            © 2026 PetCard. All rights reserved.
          </span>
          <span className={styles.copyRight}>
            <a
              href="https://visezy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.copyLink}
            >
              Designed and Developed by Visezy Solutions PVT LTD
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

type FooterColumnProps = {
  title: string;
  links: readonly (readonly [string, string])[];
  showArrow?: boolean;
};

function FooterColumn({
  title,
  links,
  showArrow = false,
}: FooterColumnProps) {
  return (
    <div className={styles.footerColumn}>
      <h4>{title}</h4>

      <div className={styles.footerLinks}>
        {links.map(([label, href]) => (
          <Link key={`${label}-${href}`} href={href}>
            <span>{label}</span>


          </Link>
        ))}
      </div>
    </div>
  );
}