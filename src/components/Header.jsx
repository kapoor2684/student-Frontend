import "./Header.css";

export default function Header({ studentCount }) {
  return (
    <header className="header">
      <div className="header__inner">

        <div className="header__brand">
          <div className="header__logo">🎓</div>
          <div>
            <div className="header__title">StudentHub</div>
            <div className="header__subtitle">Management Portal</div>
          </div>
        </div>

        <div className="header__badge">
          {studentCount} Students
        </div>

      </div>
    </header>
  );
}