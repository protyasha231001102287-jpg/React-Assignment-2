interface FooterProps {
  departmentCount: number
}

function Footer({ departmentCount }: FooterProps) {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Northstar University</span>
      <span>{departmentCount} departments · Made for curious minds</span>
    </footer>
  )
}

export default Footer
