import Link from "next/link";
import { Heart, Sparkles } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        <div className={styles.top}>
          <div className={styles.about}>
            <div className={styles.logo}>
              <Sparkles size={20} className={styles.goldStar} />
              <span>Maddy Bears</span>
            </div>
            <p className={styles.tagline}>
              Crafting cozy dreams and magical childhood smiles with the softest teddy bears and beautiful princess dolls.
            </p>
          </div>
          <div className={styles.linksColumn}>
            <h4>Magical Links</h4>
            <ul>
              <li><Link href="/">Home Sweet Home</Link></li>
              <li><Link href="/shop">Toy Catalog</Link></li>
              <li><Link href="/cart">My Dream Cart</Link></li>
            </ul>
          </div>
          <div className={styles.linksColumn}>
            <h4>Teddy Support</h4>
            <ul>
              <li><a href="#">Cuddle Advisory</a></li>
              <li><a href="#">Shipping & Returns</a></li>
              <li><a href="#">Contact Fairy</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Maddy Bears. Made with <Heart size={14} className={styles.heart} /> for all beautiful girls.</p>
        </div>
      </div>
    </footer>
  );
}
