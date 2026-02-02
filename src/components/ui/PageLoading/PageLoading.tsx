import styles from "./PageLoading.module.css";

interface PageLoadingProps {
  message?: string;
  testId?: string;
}

export function PageLoading({
  message = "Carregando...",
  testId = "page-loading",
}: PageLoadingProps) {
  return (
    <div
      className={styles.container}
      data-testid={testId}
      role="status"
      aria-live="polite"
      aria-label={message}
    >
      <div
        className={styles.spinner}
        data-testid="loading-spinner"
        aria-hidden="true"
      />
      <p className={styles.text} data-testid="loading-text">
        {message}
      </p>
    </div>
  );
}
