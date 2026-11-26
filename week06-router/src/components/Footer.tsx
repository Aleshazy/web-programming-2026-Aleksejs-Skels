interface FooterProps {
  note: string;
}

function Footer({ note }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>CampusFlow · Web Programming</span>
        <span>{note}</span>
      </div>
    </footer>
  );
}

export default Footer;