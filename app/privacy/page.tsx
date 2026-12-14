"use client";

import {
  ArrowRight,
  CheckCircle2,
  Database,
  Eye,
  FileText,
  LockKeyhole,
  Mail,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";
import { useEffect } from "react";

import styles from "./Privacy.module.css";
import Link from "next/link";
import Image from "next/image";

const sections = [
  {
    number: "01",
    icon: Database,
    title: "Information We Collect",
    intro:
      "When you use the PetCard app and website, the following information may be collected and stored.",
    items: [
      "Account information: your name, email address and an optional phone number. If you sign in with Google, we receive your name and email address from Google.",
      "Location text: the city, area or address text you choose to enter in your profile. We do not track your device location in the background.",
      "Pet information: pet profiles, health and vaccination records, tasks and reminders, memories, and other details you choose to add about your pets.",
      "Photos you upload, such as pet, profile and memory photos, which are stored with our image service provider (Cloudinary).",
      "Push notification token and time zone: used to deliver reminders and notifications at the right local time.",
      "Messages you send to the in-app pet assistant, and any support requests or feedback you send us.",
    ],
  },
  {
    number: "02",
    icon: UserRound,
    title: "How We Use Information",
    intro:
      "We use your information only to run PetCard and to look after you and your pets better.",
    items: [
      "To create and manage your account and your pet profiles.",
      "To provide features such as pet health records, tasks, reminders, memories and the digital pet identity.",
      "To send push notifications and reminders that you have enabled.",
      "To answer your questions through the in-app pet assistant and to respond to support requests.",
      "To keep the service secure, fix problems and improve reliability.",
      "To meet legal obligations where required.",
    ],
  },
  {
    number: "03",
    icon: Sparkles,
    title: "AI Assistant & Google Sign-In",
    intro:
      "PetCard uses Google services for two optional features.",
    items: [
      "Google Gemini (Google AI) powers the in-app pet assistant. When you ask it a question, your message and the pet details needed to answer it are sent to Google to generate a reply.",
      "Google Sign-In lets you log in with your Google account. Google verifies your identity and shares your name and email address with us. We never receive your Google password.",
      "Use of these Google services is also subject to Google's own privacy policy.",
      "Please avoid entering sensitive personal information that is not related to your pet in the assistant.",
    ],
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Service Providers & Sharing",
    intro:
      "We share information only with the service providers that help us run PetCard. They process data only to provide their service to us.",
    items: [
      "Expo (Expo Push Service) and Google Firebase Cloud Messaging (FCM): deliver push notifications and reminders. They receive a device push token and the notification text.",
      "Google Gemini (Google AI): answers questions you ask the in-app pet assistant.",
      "Cloudinary: stores and delivers the photos you upload.",
      "Google Sign-In: verifies your identity if you choose to sign in with Google.",
      "Hosting and database providers (Render and MongoDB): store your account and pet data on our behalf.",
      "Email provider: sends verification codes and account emails.",
      "We do not use third-party advertising, we do not use analytics or crash-reporting services that track you across apps, and we do not sell your personal data. We may disclose information if required by law or to protect the rights and safety of users or the service.",
    ],
  },
  {
    number: "05",
    icon: LockKeyhole,
    title: "Data Security",
    intro:
      "We take reasonable measures to protect your information from unauthorized access, misuse or loss.",
    items: [
      "Access to information is limited to authorized systems, personnel and service providers where necessary.",
      "Reasonable technical and organizational safeguards are used to help protect information.",
      "No online service can guarantee absolute security, so please also protect your login credentials.",
    ],
  },
  {
    number: "06",
    icon: Trash2,
    title: "Data Retention & Account Deletion",
    intro:
      "We keep your information for as long as your account is active. You can ask us to delete your account and data at any time.",
    items: [
      "In the app: open Settings, then Delete Account, and confirm.",
      "By email: write to info@petcard.in from your registered email address with the subject \"Delete my account\". Full steps are on the Delete Account page.",
      "When an account is deleted, we remove your account, owned pets, health records, tasks, memories, photos and push tokens.",
      "Deletion is completed within 30 days of your request.",
    ],
    link: { href: "/delete-account", label: "Open the Delete Account page" },
  },
  {
    number: "07",
    icon: FileText,
    title: "Your Choices & Rights",
    intro:
      "You stay in control of the information you share with PetCard.",
    items: [
      "You can review and update your profile and pet information inside the app.",
      "You can choose not to provide optional information such as your phone number, although some features may need specific information to work.",
      "You can turn push notifications off in your phone settings at any time.",
      "You can contact us to ask questions or to request corrections or deletion of your information.",
    ],
  },
  {
    number: "08",
    icon: Mail,
    title: "Contact",
    intro:
      "PetCard is operated by Visezy Solutions Private Limited. For privacy questions or requests, please contact us.",
    items: [
      "Company: Visezy Solutions Private Limited",
      "Email: info@petcard.in",
      "Phone: +91 78198 83898",
      "Address: H.No-84, Chandar Nagar, Dehradun City, Dehradun, Uttarakhand 248001, India",
    ],
  },
];


const storeBadges = (
  <>
    <div className={styles.storeBadge}>
      <img
        src="/images/apple-logo.png"
        alt="Apple"
        className={styles.storeIconImage}
      />

      <span className={styles.storeText}>
        <small>Download on the</small>
        <b>App Store</b>
      </span>
    </div>

    <div className={`${styles.storeBadge} ${styles.googleBadge}`}>
      <img
        src="/images/google-play.png"
        alt="Google Play"
        className={styles.storeIconImage}
      />

      <span className={styles.storeText}>
        <small>GET IT ON</small>
        <b>Google Play</b>
      </span>
    </div>
  </>
);

export default function Privacy() {
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>(
      `.${styles.reveal}`
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      revealElements.forEach((element) => {
        element.classList.add(styles.visible);
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add(styles.visible);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToFirstSection = () => {
    document
      .getElementById("privacy-01")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <main className={styles.page}>
      {/* Background Decoration */}

      <div className={styles.glowOne} aria-hidden="true" />

      <div className={styles.glowTwo} aria-hidden="true" />

      <div className={styles.pawWatermark} aria-hidden="true">
        <PawPrint size={150} fill="currentColor" />
      </div>

      <div className={styles.container}>
        {/* =====================================================
            HERO
        ====================================================== */}

        <header className={`${styles.hero} ${styles.reveal}`}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
             

              <h1>
                Privacy,
                <br />
                made <span>simple.</span>
              </h1>

              <p>
                This Privacy Policy explains what information the PetCard app and website collect, why we use it, who we share it with, how long we keep it and how you can delete your account. PetCard is operated by Visezy Solutions Private Limited.
              </p>

              <div className={styles.heroActions}>
                <button
                  type="button"
                  onClick={scrollToFirstSection}
                  className="btn btn-primary"
                >
                  Explore Privacy
                  
                </button>

                <a
                  href="mailto:info@petcard.in"
                  className="btn btn-outline"
                >
                  Ask a question
                 
                </a>
              </div>
            </div>

            {/* TRUST CARD */}

            <div className={styles.trustArea}>
              <div className={styles.trustHalo} aria-hidden="true" />

              <div className={styles.trustCard}>
                <div className={styles.trustHeader}>
                  <div className={styles.trustIcon}>
                    <ShieldCheck size={26} />
                  </div>

                  <div>
                    <span>PETCARD</span>
                    <strong>TRUST CENTER</strong>
                  </div>
                </div>

                <div className={styles.trustHeadline}>
                  Your privacy
                  <br />
                  <span>matters.</span>
                </div>

                <div className={styles.trustStats}>
                  <div>
                    <strong>{String(sections.length).padStart(2, "0")}</strong>
                    <span>
                      Policy
                      <br />
                      sections
                    </span>
                  </div>

                  <div>
                    <strong>{sections.reduce((n, x) => n + x.items.length, 0)}</strong>
                    <span>
                      Key
                      <br />
                      points
                    </span>
                  </div>

                  <div>
                    <strong>01</strong>
                    <span>
                      Support
                      <br />
                      email
                    </span>
                  </div>
                </div>

                <div className={styles.trustFooter}>
                  <CheckCircle2 size={15} />

                  <span>Clear information practices</span>
                </div>

                <div className={styles.trustPaw}>
                  <PawPrint size={75} fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* =====================================================
            IMPORTANT NOTICE
        ====================================================== */}

        <section className={`${styles.notice} ${styles.reveal}`}>
          <div className={styles.noticeIcon}>
            <Eye size={19} />
          </div>

          <div>
            <span>Last Updated</span>

            <p>
              Last updated: 14 December 2026. This policy applies to the PetCard mobile app and the petcard.in website, operated by Visezy Solutions Private Limited, H.No-84, Chandar Nagar, Dehradun, Uttarakhand 248001, India. Questions: info@petcard.in.
            </p>
          </div>

          <PawPrint
            className={styles.noticePaw}
            size={45}
            fill="currentColor"
          />
        </section>

        {/* =====================================================
            POLICY CARDS
        ====================================================== */}

        <section className={styles.policyArea}>
          <div className={styles.cards}>
            {sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <article
                  id={`privacy-${section.number}`}
                  key={section.number}
                  className={`${styles.policyCard} ${styles.reveal}`}
                  style={{
                    "--delay": `${index * 70}ms`,
                  } as React.CSSProperties}
                >
                  {/* Card Header */}

                  <div className={styles.cardHeader}>
                    <div className={styles.cardTop}>
                     

                      <div className={styles.sectionIcon}>
                        <Icon size={21} />
                      </div>
                    </div>

                    <h2>{section.title}</h2>

                    <div className={styles.titleLine} />
                  </div>

                  {/* Card Content */}

                  <div className={styles.cardContent}>
                    <p className={styles.intro}>{section.intro}</p>

                    <div className={styles.detailGrid}>
                      {section.items.map((item, itemIndex) => (
                        <div
                          className={styles.detailItem}
                          key={`${section.number}-${itemIndex}`}
                        >
                          <div className={styles.detailIcon}>
                            <CheckCircle2 size={15} />
                          </div>

                          <div className={styles.detailCopy}>
                            <span className={styles.detailNumber}>
                              {String(itemIndex + 1).padStart(2, "0")}
                            </span>

                            <p>{item}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {"link" in section && section.link ? (
                      <p className={styles.intro} style={{ marginTop: 16 }}>
                        <Link href={section.link.href}>
                          <strong>{section.link.label} →</strong>
                        </Link>
                      </p>
                    ) : null}
                  </div>

                  {/* Decorative Paw */}

                  <div className={styles.cardPaw} aria-hidden="true">
                    <PawPrint size={65} fill="currentColor" />
                  </div>
                </article>
              );
            })}
          </div>

          {/* =================================================
              CONTACT CARD
          ================================================== */}

          

        </section>


        {/* =====================================================
    FINAL DOWNLOAD
    ===================================================== */}

      <section
        className={`${styles.finalDownload} ${styles.homeReveal}`}
        id="download-app"
        data-home-reveal="download"
      >
        <div className={`${styles.container} container ${styles.finalDownloadCard}`}>

          {/* ================= PETS ================= */}

          <div className={styles.finalPets}>
            <Image
              src="/images/HowItWorksFooter.png"
              alt="PETCARD pets"
              fill
              priority

              className={styles.finalPetsImage}
            />
          </div>


          {/* ================= COPY ================= */}

          <div className={styles.finalCopy}>

            <h2>
              Still have a
                
                question? <strong>Talk to us.</strong>
            </h2>

            <p>
             For privacy-related questions or requests, reach out to the
               
              {" "}<br className={styles.desktopBreak} />
             PetCard team using the official support email.
            </p>

          </div>


          {/* ================= STORE BADGES ================= */}

           <div className={styles.finalButtons}>
            {storeBadges}
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}