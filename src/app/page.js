import Image from 'next/image';
import Link from 'next/link';
import { Cpu, Monitor, Camera, ShoppingCart, Wrench } from 'lucide-react';
import styles from './page.module.css';
import QuotationForm from '@/components/QuotationForm';
import FallingText from '@/components/FallingText';

export const metadata = {
  title: 'SIDHI VINAYAGA COMPUTERS',
  description: 'Premium Computer Spares, System Resale, and Camera Installation Services by Sugumar S.',
};

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={`container ${styles.navContainer}`}>
          <Link href="/" className={styles.logo}>
            <Image src="/logo.png" alt="SIDHI VINAYAGA COMPUTERS Logo" width={40} height={40} className={styles.logoImg} />
            <span className="animated-gradient-text">SIDHI VINAYAGA COMPUTERS</span>
          </Link>
          <div className={styles.navLinks}>
            <Link href="#services" className={styles.navLink}>Services</Link>
            <Link href="#about" className={styles.navLink}>About Us</Link>
            <Link href="#contact" className={styles.navLink}>Get a Quote</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={`container ${styles.heroContent}`}>
          <Image src="/logo.png" alt="SIDHI VINAYAGA COMPUTERS Logo" width={120} height={120} className={`${styles.heroLogo} animate-fade-in`} />
          <h1 className={`${styles.heroTitle} animate-fade-in`}>
            Next-Gen Tech Solutions & <span className="animated-gradient-text">Installations</span>
          </h1>
          <p className={`${styles.heroSubtitle} animate-fade-in delay-1`}>
            Your trusted partner for premium computer spares, high-performance system resale, and professional security camera installations.
          </p>
          <div className={`${styles.heroButtons} animate-fade-in delay-2`}>
            <Link href="#contact" className={styles.primaryBtn}>
              Request a Quote
            </Link>
            <Link href="#services" className={styles.secondaryBtn}>
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section">
        <div className="container">
          <h2 className="section-title">
            <FallingText text="Our Services" highlightWords={["Services"]} />
          </h2>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <Wrench size={32} />
              </div>
              <h3>Computer Assembly</h3>
              <p>Custom PC builds tailored to your specific needs, ranging from budget-friendly desktops to high-end gaming and workstation rigs at highly competitive prices.</p>
            </div>
            
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <Cpu size={32} />
              </div>
              <h3>Computer Spares</h3>
              <p>We source and supply high-quality, genuine computer components for upgrades and repairs, ensuring maximum performance and reliability.</p>
            </div>
            
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <Monitor size={32} />
              </div>
              <h3>System Resale</h3>
              <p>Looking for an upgrade? We offer certified refurbished and pre-owned computer systems that deliver exceptional value without compromising quality.</p>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <Camera size={32} />
              </div>
              <h3>Camera Installation</h3>
              <p>Professional end-to-end security camera installation services for homes and businesses. Secure your premises with our modern surveillance solutions.</p>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <ShoppingCart size={32} />
              </div>
              <h3>IT Procurement</h3>
              <p>Comprehensive procurement services tailored for businesses. We handle the sourcing and deployment of your IT infrastructure efficiently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`section ${styles.about}`}>
        <div className="container">
          <h2 className="section-title">
            <FallingText text="About Us" highlightWords={["Us"]} />
          </h2>
          <div className={styles.aboutContent}>
            <p className={styles.aboutText}>
              At SIDHI VINAYAGA COMPUTERS, we believe in delivering uncompromised quality and state-of-the-art technological solutions. With years of expertise in the hardware domain, we have established ourselves as a premier destination for computer enthusiasts and businesses alike. Our commitment to excellence drives every installation and every product we sell.
            </p>
            <div className={styles.owner}>
              Owned & Managed by Sugumar S
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">
            <FallingText text="Request a Quotation" highlightWords={["Quotation"]} />
          </h2>
          <QuotationForm />
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <p className={styles.footerText}>
            &copy; {new Date().getFullYear()} SIDHI VINAYAGA COMPUTERS. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
