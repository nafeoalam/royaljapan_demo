// Reusable Loading, Error, and Empty State Components

export function LoadingSpinner({ text = "読み込み中..." }) {
  return (
    <div style={styles.container}>
      <div style={styles.spinner}></div>
      <p style={styles.text}>{text}</p>
      <style>{spinnerKeyframes}</style>
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div style={styles.container}>
      <div style={styles.errorBox}>
        <p style={styles.errorTitle}>エラーが発生しました</p>
        <p style={styles.errorMessage}>{message}</p>
        {onRetry && (
          <button onClick={onRetry} style={styles.retryButton}>
            再試行
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyState({ message = "データがありません" }) {
  return (
    <div style={styles.container}>
      <div style={styles.emptyBox}>
        <p style={styles.emptyMessage}>{message}</p>
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "300px",
    padding: "20px",
  },
  spinner: {
    border: "4px solid #f3f3f3",
    borderTop: "4px solid #8F121A",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    animation: "spin 1s linear infinite",
  },
  text: {
    marginTop: "20px",
    fontSize: "16px",
    color: "#333",
  },
  errorBox: {
    backgroundColor: "#fff5f5",
    border: "2px solid #8F121A",
    borderRadius: "8px",
    padding: "30px",
    maxWidth: "500px",
    textAlign: "center",
  },
  errorTitle: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#8F121A",
    marginBottom: "10px",
  },
  errorMessage: {
    fontSize: "16px",
    color: "#333",
    marginBottom: "20px",
    lineHeight: "1.6",
  },
  retryButton: {
    backgroundColor: "#8F121A",
    color: "white",
    border: "none",
    borderRadius: "4px",
    padding: "10px 30px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "opacity 0.2s",
  },
  emptyBox: {
    padding: "30px",
    textAlign: "center",
  },
  emptyMessage: {
    fontSize: "18px",
    color: "#666",
  },
};

// Keyframes for spinner animation
const spinnerKeyframes = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
