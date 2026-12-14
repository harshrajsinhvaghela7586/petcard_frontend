"use client";

import {
  CheckCircle2,
  Clock,
  Eye,
  ListChecks,
  Mail,
  PawPrint,
  ShieldCheck,
  Smartphone,
  Trash2,
} from "lucide-react";
import { useEffect } from "react";

import styles from "../privacy/Privacy.module.css";
import Link from "next/link";
import { COMPANY } from "../../lib/company";

const mailSubject = encodeURIComponent("Delete my PetCard account");
const mailBody = encodeURIComponent(
  "Hello PetCard team,\n\nPlease delete my PetCard account and all associated data.\n\nRegistered email address: \n\nThank you."
);

const sections = [
  {
    number: "01",
    icon: Smartphone,
    title: "Delete from the App",
    intro:
      "The fastest way to delete your account is directly inside the PetCard app.",
    items: [
      "Open the PetCard app and log in to your account.",
      "Go to Settings.",
      "Tap Delete Account.",
      "Read the confirmation message and confirm the deletion.",
      "You will be logged out and your deletion request will be processed.",
    ],
  },
  {
    number: "02",
    icon: Mail,
    title: "Request Deletion by Email",
    intro:
      "If you cannot access the app, or no longer have it installed, you can ask us to delete your account by email.",
    items: [
      `Send an email to ${COMPANY.email} from the email address registered with your PetCard account.`,
      'Use the subject "Delete my PetCard account" and mention the registered email address.',
      "We may reply to confirm that the request really comes from you before we delete anything.",
      `We will confirm once your account has been deleted. Deletion is completed within ${COMPANY.deleteDays} days.`,
    ],
  },
  {
    number: "03",
    icon: Trash2,
    title: "What Gets Deleted",
    intro:
      "When your account is deleted, the following data is permanently removed.",
    items: [
      "Your account and profile information (name, email, phone number and location text).",
      "All pets owned by your account and their profiles.",
      "Health records and vaccination records.",
      "Tasks and reminders.",
      "Memories and the photos you uploaded.",
      "Push notification tokens linked to your devices.",
    ],
  },
  {
    number: "04",
    icon: Clock,
    title: "How Long It Takes",
    intro:
      "We process deletion requests as quickly as we can.",
    items: [
      `Your data is deleted within ${COMPANY.deleteDays} days of your request.`,
      "Once deleted, your data cannot be recovered. If you want to keep anything, please note it down before deleting your account.",
      "After deletion you can create a new account at any time, but it will start empty.",
    ],
  },
];

export default function DeleteAccount() {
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
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const scrollToFirstSection = () => {
    document
      .getElementById("delete-01")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className={styles.page}>
      <div className={styles.glowOne} aria-hidden="true" />
      <div className={styles.glowTwo} aria-hidden="true" />

      <div className={styles.pawWatermark} aria-hidden="true">
        <PawPrint size={150} fill="currentColor" />
      </div>

      <div className={styles.container}>
        {/* HERO */}
        <header className={`${styles.hero} ${styles.reveal}`}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1>
                Delete your
                <br />
                <span>account.</span>
              </h1>

              <p>
                You can delete your PetCard account and all the data linked to
                it at any time, either inside the app or by sending us an
                email. This page explains how, what gets deleted and how long
                it takes. PetCard is operated by {COMPANY.legalName}.
              </p>

              <div className={styles.heroActions}>
                <button
                  type="button"
                  onClick={scrollToFirstSection}
                  className="btn btn-primary"
                >
                  See the steps
                </button>

                <a
                  href={`mailto:${COMPANY.email}?subject=${mailSubject}&body=${mailBody}`}
                  className="btn btn-outline"
                >
                  Request by email
                </a>
              </div>
            </div>

            <div className={styles.trustArea}>
              <div className={styles.trustHalo} aria-hidden="true" />

              <div className={styles.trustCard}>
                <div className={styles.trustHeader}>
                  <div className={styles.trustIcon}>
                    <ShieldCheck size={26} />
                  </div>

                  <div>
                    <span>PETCARD</span>
                    <strong>ACCOUNT DELETION</strong>
                  </div>
                </div>

                <div className={styles.trustHeadline}>
                  You are in
                  <br />
                  <span>control.</span>
                </div>

                <div className={styles.trustStats}>
                  <div>
                    <strong>02</strong>
                    <span>
                      Ways to
                      <br />
                      delete
                    </span>
                  </div>

                  <div>
                    <strong>{COMPANY.deleteDays}</strong>
                    <span>
                      Days to
                      <br />
                      complete
                    </span>
                  </div>

                  <div>
                    <strong>06</strong>
                    <span>
                      Data types
                      <br />
                      removed
                    </span>
                  </div>
                </div>

                <div className={styles.trustFooter}>
                  <CheckCircle2 size={15} />
                  <span>Simple, clear account deletion</span>
                </div>

                <div className={styles.trustPaw}>
                  <PawPrint size={75} fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* NOTICE */}
        <section className={`${styles.notice} ${styles.reveal}`}>
          <div className={styles.noticeIcon}>
            <Eye size={19} />
          </div>

          <div>
            <span>Please note</span>

            <p>
              Deleting your account is permanent. Your account, owned pets,
              health records, tasks, memories, photos and push tokens will be
              removed and cannot be restored. For more details, read our{" "}
              <Link href="/privacy">
                <strong>Privacy Policy</strong>
              </Link>
              .
            </p>
          </div>

          <PawPrint
            className={styles.noticePaw}
            size={45}
            fill="currentColor"
          />
        </section>

        {/* STEPS */}
        <section className={styles.policyArea}>
          <div className={styles.cards}>
            {sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <article
                  id={`delete-${section.number}`}
                  key={section.number}
                  className={`${styles.policyCard} ${styles.reveal}`}
                  style={{
                    "--delay": `${index * 70}ms`,
                  } as React.CSSProperties}
                >
                  <div className={styles.cardHeader}>
                    <div className={styles.cardTop}>
                      <div className={styles.sectionIcon}>
                        <Icon size={21} />
                      </div>
                    </div>

                    <h2>{section.title}</h2>

                    <div className={styles.titleLine} />
                  </div>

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
                  </div>

                  <div className={styles.cardPaw} aria-hidden="true">
                    <PawPrint size={65} fill="currentColor" />
                  </div>
                </article>
              );
            })}

            {/* CONTACT */}
            <article
              className={`${styles.policyCard} ${styles.reveal}`}
              style={{ "--delay": "300ms" } as React.CSSProperties}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardTop}>
                  <div className={styles.sectionIcon}>
                    <ListChecks size={21} />
                  </div>
                </div>

                <h2>Need Help?</h2>

                <div className={styles.titleLine} />
              </div>

              <div className={styles.cardContent}>
                <p className={styles.intro}>
                  If you have any problem deleting your account, contact us and
                  we will help.
                </p>

                <div className={styles.detailGrid}>
                  {[
                    `Company: ${COMPANY.legalName}`,
                    `Email: ${COMPANY.email}`,
                    `Phone: ${COMPANY.phone}`,
                    `Address: ${COMPANY.address}`,
                  ].map((item, itemIndex) => (
                    <div className={styles.detailItem} key={item}>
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
              </div>

              <div className={styles.cardPaw} aria-hidden="true">
                <PawPrint size={65} fill="currentColor" />
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
