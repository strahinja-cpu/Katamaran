import styles from "./Logo.module.css";

/**
 * A catamaran from above: two hulls and a bridge deck. The space between the hulls is a river
 * widening into the sea, and the same shape points north.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="6 0 36 48" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14.5 1.5C11 8 9 16.5 9 26V46H14.8C16 38 19 31 24 24.5C29 31 32 38 33.2 46H39V26C39 16.5 37 8 33.5 1.5C31 6.5 29.4 12.5 29 19.5H19C18.6 12.5 17 6.5 14.5 1.5Z"
      />
    </svg>
  );
}

/** Takes the colour of its surroundings, which gives the light, dark and one-colour versions. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`${styles.logo} ${className}`} translate="no">
      <Mark className={styles.mark} />
      <span className={styles.word}>
        Explorer <span>Adventure Club</span>
      </span>
    </span>
  );
}
