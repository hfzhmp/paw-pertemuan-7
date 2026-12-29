interface FooterProps {
  studentName: string;
  studentNim: string;
  githubUrl: string;
  portfolioUrl: string;
}

export function Footer({
  studentName,
  studentNim,
  githubUrl,
  portfolioUrl,
}: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; 2026 {studentName} (NIM {studentNim}) &bull; Teknik Informatika
        </p>
        <div className="footer-links">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub (@hfzhmp)
          </a>
          <a href={portfolioUrl}>Kembali ke Portofolio</a>
        </div>
      </div>
    </footer>
  );
}