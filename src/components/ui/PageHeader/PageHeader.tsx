interface PageHeaderProps {
  title: string;
  subtitle: string;
  id?: string;
}

export const PageHeader = ({ title, subtitle, id }: PageHeaderProps) => {
  return (
    <div
      style={{
        maxWidth: "1220px",
        margin: "0 auto",
        padding: "0 16px",
        marginBottom: "2rem",
      }}
    >
      <header>
        <h1
          id={id}
          style={{
            fontSize: "2.5rem",
            fontWeight: 600,
            color: "#101010",
            marginBottom: "0.5rem",
            margin: 0,
          }}
        >
          {title}
        </h1>
        <p style={{ color: "#666", fontSize: "1rem", margin: 0 }}>{subtitle}</p>
      </header>
    </div>
  );
};
